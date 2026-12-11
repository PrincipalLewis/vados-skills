import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = path.join(skill, 'live', 'recheck-ids.mjs');
const USAGE = 'Usage: node recheck-ids.mjs <review-folder>';

const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 30000 });
// One line, so a failure can be read from the workflow's log.
const said = r => `actual ${JSON.stringify({ status: r.status, stdout: r.stdout, stderr: r.stderr })}`;
const idsPath = dir => path.join(dir, 'recheck-ids.txt');
const W28 = (dir, k) => `wrote ${idsPath(dir)} (${k} id(s))\n`;

function folder(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'recheck-ids-'));
  t.after(() => { fs.chmodSync(dir, 0o700); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); });
  return dir;
}

const ID = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
// Keys in the order the server stores them.
const entry = (n, createdAt, { type = 'explain', targetType = 'node', targetId = 'cart_svc', sender, text } = {}) => JSON.stringify({
  id: ID(n), createdAt, type, targetType, targetId, flowId: 'main', stepId: 's4', version: 'a'.repeat(64), revision: 1,
  ...(sender ? { sender } : {}), ...(text ? { text } : {}),
});
const at = s => `2026-01-01T10:00:0${s}.000Z`;

// Made up: one question's explain and note, a bare explain, a re-ask, user entries, a bad line, a repeat, out of order, a tie.
const LOG = [
  entry(1, at(1), { sender: 'recheck', text: '[recheck] Reason: a word. What does the cart service own?' }),
  entry(2, at(2), { type: 'note', sender: 'recheck', text: '[recheck] Reason: a word. Which tax rule applies?' }),
  entry(101, at(3), { type: 'note', text: 'Make this call async.' }),
  '{"id": "not json',
  entry(4, at(5), { targetType: 'edge', targetId: 'calc', sender: 'recheck' }),
  entry(3, at(4), { sender: 'recheck', text: '[recheck] Reason: still unclear. What does the cart service own?' }),
  entry(102, at(6), { type: 'note', targetId: 'tax', text: '[recheck] I typed this myself' }),
  entry(2, at(2), { type: 'note', sender: 'recheck', text: '[recheck] Reason: a word. Which tax rule applies?' }),
  entry(6, at(7), { type: 'note', targetId: 'tax', sender: 'recheck', text: '[recheck] Reason: a term. What is a tax line?' }),
  entry(5, at(7), { targetId: 'tax', sender: 'recheck' }),
].join('\n') + '\n';
const STAMPED = [1, 2, 3, 4, 6, 5].map(ID);
const FILE = STAMPED.map(id => `${id}\n`).join('');

function logged(t, log) {
  const dir = folder(t);
  if (log !== undefined) fs.writeFileSync(path.join(dir, 'feedback.ndjson'), log);
  return dir;
}

test('T9, TC-006: the file holds exactly the stamped ids, in createdAt order with ties in log order, one a line, with no repeats', t => {
  const dir = logged(t, LOG), r = run(dir);
  assert.equal(r.status, 0, said(r));
  assert.equal(fs.readFileSync(idsPath(dir), 'utf8'), FILE);
  assert.match(fs.readFileSync(idsPath(dir), 'utf8'), /^(?:[0-9a-f-]+\n)+$/, 'the file holds more than ids and newlines');
  assert.equal(r.stdout, W28(dir, 6), said(r));
});

test('TC-006: a stamped line whose id holds whitespace is left out, so the file stays ids and newlines only', t => {
  const odd = JSON.stringify({ id: 'two words\nand a line', createdAt: at(1), type: 'explain', sender: 'recheck' });
  const dir = logged(t, `${odd}\n${LOG}`), r = run(dir);
  assert.equal(r.status, 0, said(r));
  assert.equal(fs.readFileSync(idsPath(dir), 'utf8'), FILE);
});

test('FR-012 AC 4: with no stamped entry the file is 0 bytes, also over an existing file', t => {
  const users = [entry(101, at(3), { type: 'note', text: 'Make this call async.' }), entry(102, at(6), { type: 'note', text: '[recheck] I typed this myself' })];
  const dir = logged(t, users.join('\n') + '\n');
  fs.writeFileSync(idsPath(dir), `${ID(1)}\n`);
  const r = run(dir);
  assert.equal(r.status, 0, said(r));
  assert.equal(fs.readFileSync(idsPath(dir), 'utf8'), '');
  assert.equal(r.stdout, W28(dir, 0), said(r));
});

test('FR-012 AC 4: an existing file is rebuilt in place, a second run gives the same bytes, and no temp file is left', t => {
  const dir = logged(t, LOG);
  fs.writeFileSync(idsPath(dir), `${ID(9)}\n${ID(1)}\n`);
  const first = run(dir);
  assert.equal(first.status, 0, said(first));
  const bytes = fs.readFileSync(idsPath(dir));
  assert.equal(bytes.toString('utf8'), FILE);
  const second = run(dir);
  assert.equal(second.status, 0, said(second));
  assert.deepEqual(fs.readFileSync(idsPath(dir)), bytes);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['feedback.ndjson', 'recheck-ids.txt']);
});

test('W28: with no feedback.ndjson the file is empty and the line ends (0 id(s))', t => {
  const dir = logged(t), r = run(dir);
  assert.equal(r.status, 0, said(r));
  assert.equal(fs.readFileSync(idsPath(dir), 'utf8'), '');
  assert.equal(r.stdout, W28(dir, 0), said(r));
  assert.ok(r.stdout.trimEnd().endsWith('(0 id(s))'), said(r));
});

test('TC-007: no argument exits 2 with the usage line; a path that is not a folder exits 1 and writes nothing', t => {
  const none = run();
  assert.deepEqual([none.status, none.stderr], [2, `${USAGE}\n`], said(none));
  const dir = logged(t, LOG), file = path.join(dir, 'feedback.ndjson'), missing = path.join(dir, 'no-such-folder');
  for (const p of [file, missing]) {
    const r = run(p);
    assert.deepEqual([r.status, r.stderr], [1, `${p} is not a folder\n`], said(r));
  }
  assert.deepEqual(fs.readdirSync(dir), ['feedback.ndjson']);
});

test('a write that fails exits 1 and leaves the old file as it was', t => {
  // Root and Windows ignore the folder's mode, so the write would not fail there.
  if (process.platform === 'win32' || process.getuid?.() === 0) return t.skip('the folder mode does not stop this user');
  const dir = logged(t, LOG), old = `${ID(9)}\n`;
  fs.writeFileSync(idsPath(dir), old);
  fs.chmodSync(dir, 0o500);
  const r = run(dir);
  fs.chmodSync(dir, 0o700);
  assert.equal(r.status, 1, said(r));
  assert.notEqual(r.stderr, '', said(r));
  assert.equal(fs.readFileSync(idsPath(dir), 'utf8'), old);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['feedback.ndjson', 'recheck-ids.txt']);
});

test('TC-007: recheck-ids.mjs imports only node: modules and ./model.mjs, and the files it names are in the skill folder', () => {
  const code = fs.readFileSync(script, 'utf8');
  const imports = [...code.matchAll(/^import\s[^;]*?from\s+'([^']+)'/gm)].map(m => m[1]);
  assert.ok(imports.length > 0, 'no import found');
  assert.ok(!/\bimport\s*\(|\brequire\s*\(/.test(code), 'a dynamic import or a require');
  for (const name of imports) assert.ok(name.startsWith('node:') || name === './model.mjs', `imports ${name}`);
  for (const [, name] of code.matchAll(/'([\w./-]+\.(?:mjs|html|md))'/g)) {
    const file = path.resolve(path.dirname(script), name);
    assert.ok(file.startsWith(skill + path.sep) && fs.existsSync(file), `names ${name}`);
  }
});
