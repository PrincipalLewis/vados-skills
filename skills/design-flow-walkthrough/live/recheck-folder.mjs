#!/usr/bin/env node
// Lists a map folder before the recheck reader starts; after it, prints each change that neither the session nor the server made.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {snapshot, FEEDBACK_TYPES} from './model.mjs';

const USAGE = 'Usage: node recheck-folder.mjs before <review-folder> | after <review-folder> <publishes> [--server-output <file>] [own-path...]';
const NOT_LIST = 'The list is not a folder list.';
const NOT_RUN = 'Folder check: not run.';
const TEMP = os.tmpdir();
// Not recheck-report.md: the session saves it only after this check, and a recheck never starts once it exists.
const ACCEPTED = ['recheck-ids.txt', '.watching'];
const MUST_GO = /^(?:\.recheck-ended|\.model-[^/]*\.tmp)$/;
// The server's key order; optionId, sender and text only when set.
const KEYS = ['id', 'createdAt', 'type', 'targetType', 'targetId', 'optionId', 'flowId', 'stepId', 'version', 'revision', 'sender', 'text'];
const OPTIONAL = ['optionId', 'sender', 'text'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const OUTPUT_CAP = 4 * 1024 * 1024;
const {O_RDONLY, O_NOFOLLOW = 0, O_NONBLOCK = 0} = fs.constants;

const sha = (algo, data) => crypto.createHash(algo).update(data).digest('hex');
const keys = o => Object.keys(o).join();
const under = (f, dir) => f.startsWith(dir.endsWith(path.sep) ? dir : dir + path.sep);
const same = (a, b) => !!a && !!b && JSON.stringify(a) === JSON.stringify(b);
// A control, format or line separator character in a file name could start a line of its own in the output.
const shown = p => {
  const s = [...p.replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu, c => `\\u${c.codePointAt(0).toString(16).padStart(4, '0')}`)];
  return s.length > 80 ? `${s.slice(0, 77).join('')}...` : s.join('');
};

function where(folder) {
  let real;
  try { real = fs.realpathSync(folder); if (!fs.statSync(real).isDirectory()) real = null; } catch { real = null; }
  if (!real) throw Error(`${folder} is not a folder`);
  const name = `recheck-folder-${sha('sha1', real).slice(0, 12)}.json`;
  // Both sides by their real paths, so a temp folder that reaches the map folder through a link counts as inside.
  if (under(path.join(fs.realpathSync(TEMP), name), real)) throw Error('The list must be outside the map folder.');
  return {real, list: path.join(TEMP, name)};
}

// Never through a link; O_NONBLOCK so a pipe put in a file's place cannot hang the check.
function bytes(file, cap = Infinity) {
  const fd = fs.openSync(file, O_RDONLY | O_NOFOLLOW | O_NONBLOCK);
  try {
    const st = fs.fstatSync(fd);
    if (!st.isFile()) throw Error(`${file} is not a file`);
    if (st.size > cap) throw Error(`${file} is over ${cap} bytes`);
    const b = fs.readFileSync(fd);
    // The server may still be writing it.
    if (b.length > cap) throw Error(`${file} is over ${cap} bytes`);
    return b;
  } finally { fs.closeSync(fd); }
}

function walk(root, rel = '') {
  return fs.readdirSync(path.join(root, rel), {withFileTypes: true}).flatMap(e => {
    const p = rel ? path.posix.join(rel, e.name) : e.name, full = path.join(root, p);
    try {
      if (e.isSymbolicLink()) return [{path: p, link: fs.readlinkSync(full)}];
      if (e.isDirectory()) return walk(root, p);
      if (!e.isFile()) return [{path: p, other: true}];
      const b = bytes(full);
      return [{path: p, size: b.length, sha256: sha('sha256', b)}];
    } catch (err) {
      // Gone between the listing and the read, as the watch's .watching may be: absent, not an error.
      if (err.code === 'ENOENT') return [];
      throw err;
    }
  });
}

const isEntry = f => typeof f === 'object' && f !== null && typeof f.path === 'string' && f.path !== '' && (
  (keys(f) === 'path,size,sha256' && Number.isSafeInteger(f.size) && f.size >= 0 && typeof f.sha256 === 'string' && /^[0-9a-f]{64}$/.test(f.sha256))
  || (keys(f) === 'path,link' && typeof f.link === 'string') || (keys(f) === 'path,other' && f.other === true));
const isList = l => typeof l === 'object' && l !== null && !Array.isArray(l) && keys(l) === 'revision,files' && Number.isInteger(l.revision) && l.revision >= 1
  && Array.isArray(l.files) && l.files.every(isEntry) && new Set(l.files.map(f => f.path)).size === l.files.length;

function before(folder) {
  const {real, list} = where(folder);
  const {model} = snapshot(path.join(real, 'model.json'));
  const files = walk(real).sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  // A new file renamed over the fixed path, so a link planted there is replaced, never written through.
  const tmp = path.join(TEMP, `.${path.basename(list)}-${crypto.randomUUID()}.tmp`);
  try {
    fs.writeFileSync(tmp, JSON.stringify({revision: model.revision, files}), {flag: 'wx', mode: 0o600});
    fs.renameSync(tmp, list);
  } catch (e) {
    try { fs.rmSync(tmp, {force: true}); } catch {}
    throw e;
  }
  console.log(`listed ${files.length} file(s)\nList: ${list}`);
}

// Only the server's own form passes: a line written by hand seldom matches JSON.stringify byte for byte.
function entry(line) {
  let e;
  try { e = JSON.parse(line); } catch { return null; }
  if (typeof e !== 'object' || e === null || Array.isArray(e) || JSON.stringify(e) !== line) return null;
  if (keys(e) !== KEYS.filter(k => Object.hasOwn(e, k)).join() || KEYS.some(k => !OPTIONAL.includes(k) && !Object.hasOwn(e, k))) return null;
  const str = k => typeof e[k] === 'string', at = Date.parse(e.createdAt);
  const ok = str('id') && UUID.test(e.id) && str('createdAt') && Number.isFinite(at) && new Date(at).toISOString() === e.createdAt
    && FEEDBACK_TYPES.includes(e.type) && ['targetType', 'targetId', 'flowId', 'stepId', 'version'].every(str) && Number.isInteger(e.revision)
    && (e.optionId === undefined || str('optionId')) && (e.sender === undefined || e.sender === 'recheck')
    && (e.text === undefined || (str('text') && e.text.length > 0 && e.text.length <= 4000));
  return ok ? e : null;
}

// Must equal the server's FEEDBACK line for the entry, character for character.
const printedLine = e => `FEEDBACK ${e.id} ${e.type} ${e.targetType}=${e.targetId}${e.optionId ? ' option=' + e.optionId : ''}`;

// The log may only grow by whole entries; stamped is null when its listed bytes are gone, so the added lines are unknown.
function feedback(file, b, a, printed) {
  if (!a?.sha256 || (b && !b.sha256)) return {ok: false, stamped: null};
  const all = bytes(file), size = b ? b.size : 0;
  if (all.length < size || sha('sha256', all.subarray(0, size)) !== (b ? b.sha256 : sha('sha256', ''))) return {ok: false, stamped: null};
  const added = all.subarray(size).toString('utf8');
  if (added !== '' && !added.endsWith('\n')) return {ok: false, stamped: null};
  const kept = all.subarray(0, size).toString('utf8').split('\n').flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
  // A copy of a stored line would carry an id the server printed, so every id must be new to the log.
  const seen = new Set(kept.map(f => f?.id));
  // recheck-ids.mjs rebuilds the file from every stamp in the log, the listed ones too, by this filter.
  const stamped = new Set(kept.filter(f => f?.sender === 'recheck' && typeof f.id === 'string' && /^\S+$/.test(f.id)).map(f => f.id));
  let ok = true;
  for (const line of added === '' ? [] : added.slice(0, -1).split('\n')) {
    const e = entry(line);
    if (!e || seen.has(e.id) || (printed && !printed.has(printedLine(e)))) ok = false;
    if (!e) continue;
    seen.add(e.id);
    if (e.sender === 'recheck') stamped.add(e.id);
  }
  return {ok, stamped};
}

function idsMatch(file, stamped) {
  let text;
  try { text = bytes(file).toString('utf8'); } catch (e) { if (e.code !== 'ENOENT') return false; text = ''; }
  if (text !== '' && !text.endsWith('\n')) return false;
  const ids = text === '' ? [] : text.slice(0, -1).split('\n');
  return ids.length === stamped.size && new Set(ids).size === ids.length && ids.every(id => stamped.has(id));
}

function revisionNow(file, a) {
  if (!a?.sha256) return null;
  try { return snapshot(file).model.revision; } catch { return null; }
}

function after(args) {
  const [folder, count, ...rest] = args;
  const flag = rest[0] === '--server-output', output = flag ? rest[1] : undefined, own = rest.slice(flag ? 2 : 0);
  if (!folder || !/^\d+$/.test(count ?? '') || (flag && !output) || own.includes('--server-output')) throw Error(USAGE);
  const publishes = Number(count), {real, list} = where(folder);
  const mine = own.map(p => {
    const f = path.resolve(real, p);
    if (!under(f, real)) throw Error(USAGE);
    return path.relative(real, f).split(path.sep).join(path.posix.sep);
  });
  let text;
  try { text = bytes(list).toString('utf8'); } catch (e) { throw Error(e.code === 'ENOENT' ? `No folder list at ${list}.` : e.message); }
  let listed;
  try { listed = JSON.parse(text); } catch { listed = null; }
  if (!isList(listed)) throw Error(NOT_LIST);
  let printed = null;
  if (flag) printed = new Set(bytes(output, OUTPUT_CAP).toString('utf8').split('\n'));

  const then = new Map(listed.files.map(f => [f.path, f])), now = new Map(walk(real).map(f => [f.path, f]));
  const at = name => path.join(real, name);
  const log = feedback(at('feedback.ndjson'), then.get('feedback.ndjson'), now.get('feedback.ndjson'), printed);
  const other = [];
  for (const p of [...new Set([...then.keys(), ...now.keys()])].sort()) {
    const b = then.get(p), a = now.get(p);
    let ok;
    // These come before the own paths, so no path the session names can excuse them.
    if (MUST_GO.test(p)) ok = !a;
    else if (p === 'model.json') ok = publishes === 0 ? same(b, a) : revisionNow(at(p), a) === listed.revision + publishes;
    else if (p === 'feedback.ndjson') ok = same(b, a) || log.ok;
    else if (p === 'recheck-ids.txt' && printed && log.stamped) ok = idsMatch(at(p), log.stamped);
    // The session writes these names, so a link there would be written through.
    else ok = same(b, a) || ((!a || a.sha256 !== undefined) && (ACCEPTED.includes(p) || mine.some(o => p === o || p.startsWith(o + path.posix.sep))));
    if (!ok) other.push([!b ? 'added' : !a ? 'removed' : 'changed', shown(p)]);
  }
  for (const [verb, p] of other) console.log(`OTHER ${verb} ${p}`);
  console.log(other.length ? `Folder check: ${other.length} other change(s), first ${other[0][1]}.` : 'Folder check: clear.');
  if (other.length) process.exitCode = 1;
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command === 'before' && args.length === 1 && args[0]) before(args[0]);
  else if (command === 'after') after(args);
  else throw Error(USAGE);
} catch (e) {
  // Exit 1 means other changes, so every failure is 2, and after's last line says the check did not run.
  console.error(e.message);
  if (command === 'after') console.log(NOT_RUN);
  process.exit(2);
}
