#!/usr/bin/env node
// Prints the recheck reader's task: the block of references/recheck-task.md with the map's values filled in.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {snapshot} from './model.mjs';

const USAGE = 'Usage: node recheck-task.mjs <review-folder> <reader-address>';
const NOT_READER = "Not the reader's address: pass the READER_URL line's address.";
const LAYOUT = 'references/recheck-task.md layout changed; update recheck-task.mjs';
const TEMPLATE = fileURLToPath(new URL('../references/recheck-task.md', import.meta.url));
const READER = /^http:\/\/127\.0\.0\.1:([1-9]\d{0,4})\/\?token=(recheck-[A-Za-z0-9_-]{32})$/;
const BLOCK = 'recheck-page';
const FILL = ['pageAddress', 'flowAddresses', 'title', 'mode', 'flows', 'steps', 'elements', 'cap', 'details', 'unshown', 'views'];
// The slot of the page-not-opened line, which the reader fills: printed as written.
const KEEP = ['what happened'];
const SLOT = /\{([^{}\n]*)\}/g;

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
    unshown: unshownIds.length, unshownIds, views: steps.length + model.flows.length,
  };
}

// Control and format characters (BEL, ESC, zero-width, bidi, tags) go before the cut, so hidden text neither shows nor uses up the 80.
const clean = t => [...t.replace(/\r\n|[\t\n\r\v\f\u0085\u2028\u2029]/g, ' ').replace(/[\p{Cc}\p{Cf}]/gu, '')].slice(0, 80).join('');
const refuse = (exit, message) => Object.assign(Error(message), {exit});

function block() {
  const text = fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n');
  // Every fenced block counts, so a second block of any name is refused, not skipped.
  const found = [...text.matchAll(/^```([^\n`]*)\n([\s\S]*?)\n```$/gm)];
  if (found.length !== 1 || found[0][1] !== BLOCK) throw refuse(1, LAYOUT);
  const used = [...found[0][2].matchAll(SLOT)].map(m => m[1]);
  if (used.some(n => !FILL.includes(n) && !KEEP.includes(n)) || FILL.some(n => !used.includes(n))) throw refuse(1, LAYOUT);
  return found[0][2];
}

function task(args) {
  const [folder, address] = args;
  if (args.length !== 2 || !folder) throw refuse(2, USAGE);
  const reader = READER.exec(address);
  if (!reader || Number(reader[1]) > 65535) throw refuse(2, NOT_READER);
  const template = block();
  const {model} = snapshot(path.join(path.resolve(folder), 'model.json')), c = counts(model);
  // The page reads the flow from the hash with URLSearchParams, so the id is encoded as the page encodes it.
  const flowAddresses = model.flows.map(f => `- ${JSON.stringify(clean(f.title))}: ${address}#flow=${encodeURIComponent(f.id)}`).join('\n');
  const values = {
    pageAddress: address, flowAddresses, title: JSON.stringify(clean(model.title)), mode: model.mode ?? 'design',
    flows: c.flows, steps: c.steps, elements: c.elements, cap: c.cap, details: c.details, unshown: c.unshown, views: c.views,
  };
  // One pass with a function: a value holding {cap} or $& is printed as typed, never filled again.
  return template.replace(SLOT, (m, k) => Object.hasOwn(values, k) ? String(values[k]) : m);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try { process.stdout.write(task(process.argv.slice(2)) + '\n'); }
  catch (e) { console.error(e.message); process.exit(e.exit ?? 1); }
}
