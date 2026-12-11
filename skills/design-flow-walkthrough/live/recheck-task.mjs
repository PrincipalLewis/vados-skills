#!/usr/bin/env node
// Prints the recheck reader's task: a block of references/recheck-task.md with the map's values filled in.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {snapshot} from './model.mjs';

const USAGE = 'Usage: node recheck-task.mjs <review-folder> <reader-address>, or <review-folder> --copy <copy-path>';
const NOT_READER = "Not the reader's address: pass the READER_URL line's address.";
const INSIDE = 'The copy must be outside the map folder.';
const CONTROL = 'The copy path holds a control character; pick a plain path.';
const LAYOUT = 'references/recheck-task.md layout changed; update recheck-task.mjs';
const TEMPLATE = fileURLToPath(new URL('../references/recheck-task.md', import.meta.url));
const READER = /^http:\/\/127\.0\.0\.1:([1-9]\d{0,4})\/\?token=(recheck-[A-Za-z0-9_-]{32})$/;
const VALUES = ['title', 'mode', 'flows', 'steps', 'elements', 'cap', 'details', 'unshown'];
// keep: slots of frozen wordings that the reader fills, printed as written.
const BLOCKS = {
  'recheck-page': {fill: ['pageAddress', 'stateAddress', ...VALUES], keep: ['n', 'what happened']},
  'recheck-copy': {fill: ['copyPath', ...VALUES], keep: []},
};
const SLOT = /\{([^{}\n]*)\}/g;
const CONTROL_CHAR = /[\u0000-\u001f\u007f-\u009f]/;

export const cap = e => Math.min(20, Math.max(8, Math.ceil(e / 2)));

export function counts(model) {
  const items = [...model.nodes, ...model.edges], steps = model.flows.flatMap(f => f.steps);
  const shown = new Set(steps.map(s => s.edge));
  const ends = new Set(model.edges.filter(e => shown.has(e.id)).flatMap(e => [e.from, e.to]));
  // An also arrow lights up with its step but is never selected, so it counts as not shown.
  const unshownIds = [...model.nodes.filter(n => !ends.has(n.id)), ...model.edges.filter(e => !shown.has(e.id))].map(i => i.id);
  return {
    flows: model.flows.length, steps: steps.length, elements: items.length, cap: cap(items.length),
    details: items.filter(i => ['changed', 'proposed', 'removed'].includes(i.status) && i.changeDetail).length,
    unshown: unshownIds.length, unshownIds,
  };
}

// Format characters (zero-width, bidi, tags) go before the cut, so hidden text neither shows nor uses up the 80.
const quote = t => JSON.stringify([...t.replace(/\r\n|[\n\r\v\f\u0085\u2028\u2029]/g, ' ').replace(/\p{Cf}/gu, '')].slice(0, 80).join(''));
const refuse = (exit, message) => Object.assign(Error(message), {exit});

function blocks() {
  const text = fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n'), out = {};
  for (const [name, {fill, keep}] of Object.entries(BLOCKS)) {
    const found = [...text.matchAll(new RegExp(`^\`\`\`${name}\\n([\\s\\S]*?)\\n\`\`\`$`, 'gm'))];
    if (found.length !== 1) throw refuse(1, LAYOUT);
    const used = [...found[0][1].matchAll(SLOT)].map(m => m[1]);
    if (used.some(n => !fill.includes(n) && !keep.includes(n)) || fill.some(n => !used.includes(n))) throw refuse(1, LAYOUT);
    out[name] = found[0][1];
  }
  return out;
}

function task(args) {
  const [folder, second, third] = args;
  const copy = second === '--copy';
  if (!folder || (copy ? args.length !== 3 || !third : args.length !== 2)) throw refuse(2, USAGE);
  const reader = copy ? null : READER.exec(second);
  if (!copy && (!reader || Number(reader[1]) > 65535)) throw refuse(2, NOT_READER);
  const template = blocks();
  const dir = path.resolve(folder), {model} = snapshot(path.join(dir, 'model.json')), c = counts(model);
  const values = {title: quote(model.title), mode: model.mode ?? 'design', flows: c.flows, steps: c.steps, elements: c.elements, cap: c.cap, details: c.details, unshown: c.unshown};
  if (copy) {
    if (CONTROL_CHAR.test(third)) throw refuse(2, CONTROL);
    if (!fs.existsSync(third) || !fs.statSync(third).isFile()) throw refuse(1, `No copy at ${third}; run snapshot.mjs first.`);
    // Both sides resolved by the OS, so a symlink, a .. step or another letter case cannot bring the copy back into the folder.
    const real = fs.realpathSync.native(third), rel = path.relative(fs.realpathSync.native(dir), real);
    if (CONTROL_CHAR.test(real)) throw refuse(2, CONTROL);
    if (!(rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))) throw refuse(2, INSIDE);
    values.copyPath = real;
  } else {
    values.pageAddress = second;
    values.stateAddress = `http://127.0.0.1:${reader[1]}/api/state?token=${reader[2]}`;
  }
  // One pass with a function: a value holding {cap} or $& is printed as typed, never filled again.
  return template[copy ? 'recheck-copy' : 'recheck-page'].replace(SLOT, (m, k) => Object.hasOwn(values, k) ? String(values[k]) : m);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try { process.stdout.write(task(process.argv.slice(2)) + '\n'); }
  catch (e) { console.error(e.message); process.exit(e.exit ?? 1); }
}
