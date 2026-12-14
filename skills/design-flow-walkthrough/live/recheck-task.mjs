#!/usr/bin/env node
// Prints the recheck reader's task: the block of references/recheck-task.md with the map's values filled in, for the whole map or one flow.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {snapshot} from './model.mjs';

const USAGE = 'Usage: node recheck-task.mjs <review-folder> <reader-address> [<flow-number>], or plan <review-folder>';
const NO_FLOW = 'No such flow: pass its number in the map, from 1.';
const NOT_READER = "Not the reader's address: pass the READER_URL line's address.";
const LAYOUT = 'references/recheck-task.md layout changed; update recheck-task.mjs';
const TEMPLATE = fileURLToPath(new URL('../references/recheck-task.md', import.meta.url));
const READER = /^http:\/\/127\.0\.0\.1:([1-9]\d{0,4})\/\?token=(recheck-[A-Za-z0-9_-]{32})$/;
const BLOCK = 'recheck-page';
const FILL = ['pageAddress', 'flowAddresses', 'title', 'mode', 'part', 'steps', 'elements', 'cap', 'details', 'unshown', 'views'];
// Above this many views, one reader stopped early on a real map, so the session offers one reader per flow.
export const ONE_READER_VIEWS = 20;
const FLOW_NUMBER = /^[1-9]\d{0,3}$/;
// The slot of the page-not-opened line, which the reader fills: printed as written.
const KEEP = ['what happened'];
const SLOT = /\{([^{}\n]*)\}/g;

export const cap = e => Math.min(20, Math.max(8, Math.ceil(e / 2)));

const hasDetail = i => ['changed', 'proposed', 'removed'].includes(i.status) && i.changeDetail;

// The boxes and arrows some step of these flows selects, the boxes at their ends, and the rest: shown by no step.
function reach(model, flows) {
  const shown = new Set(flows.flatMap(f => f.steps.map(s => s.edge)));
  const ends = new Set(model.edges.filter(e => shown.has(e.id)).flatMap(e => [e.from, e.to]));
  return {shown, ends, nodes: model.nodes.filter(n => !ends.has(n.id)), edges: model.edges.filter(e => !shown.has(e.id))};
}

// flow: a flow's number from 1, for one reader per flow; none for the whole map.
export function counts(model, flow) {
  const items = [...model.nodes, ...model.edges], steps = model.flows.flatMap(f => f.steps);
  const map = reach(model, model.flows);
  // An also arrow lights up with its step but is never selected, so it counts as not shown.
  const unshownIds = [...map.nodes, ...map.edges].map(i => i.id);
  const whole = {
    flows: model.flows.length, steps: steps.length, elements: items.length, cap: cap(items.length),
    details: items.filter(hasDetail).length, unshown: unshownIds.length, unshownIds, views: steps.length + model.flows.length,
  };
  if (flow === undefined) return whole;
  const f = model.flows[flow - 1], last = flow === model.flows.length, own = reach(model, [f]);
  // Node and edge ids may repeat each other, so each kind keeps its own set.
  const alsoIds = new Set(f.steps.flatMap(s => s.also ?? []).filter(id => !own.shown.has(id)));
  const nodes = new Set([...own.ends, ...(last ? map.nodes.map(n => n.id) : [])]);
  const edges = new Set([...own.shown, ...alsoIds, ...(last ? map.edges.map(e => e.id) : [])]);
  // The last flow's reader also reads what no step of the map shows; an also arrow stays with its flow.
  const unshown = [...new Set([...alsoIds, ...(last ? unshownIds : [])])];
  const part = [...model.nodes.filter(n => nodes.has(n.id)), ...model.edges.filter(e => edges.has(e.id))];
  const views = f.steps.length + 1;
  return {
    flows: 1, steps: f.steps.length, elements: part.length, cap: Math.max(1, Math.round(whole.cap * views / whole.views)),
    details: part.filter(hasDetail).length, unshown: unshown.length, unshownIds: unshown, views,
  };
}

// Whether to offer one reader per flow, and the presses those readers have in all.
export function plan(model) {
  const whole = counts(model), presses = model.flows.reduce((sum, f, i) => sum + counts(model, i + 1).cap, 0);
  const offer = model.flows.length > 1 && whole.views > ONE_READER_VIEWS ? 'yes' : 'no';
  return `Views: ${whole.views} in ${whole.flows} flows, ${whole.steps} steps. Offer one reader per flow: ${offer}.\nPresses in all, one reader per flow: ${presses}.`;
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

const quoted = t => JSON.stringify(clean(t));

function task(args) {
  if (args[0] === 'plan' && args.length === 2 && args[1]) return plan(snapshot(path.join(path.resolve(args[1]), 'model.json')).model);
  const [folder, address, number] = args;
  if (args.length < 2 || args.length > 3 || !folder || (args.length === 3 && !FLOW_NUMBER.test(number))) throw refuse(2, USAGE);
  const reader = READER.exec(address);
  if (!reader || Number(reader[1]) > 65535) throw refuse(2, NOT_READER);
  const template = block();
  const {model} = snapshot(path.join(path.resolve(folder), 'model.json')), flow = number === undefined ? undefined : Number(number);
  if (flow > model.flows.length) throw refuse(2, NO_FLOW);
  const c = counts(model, flow), flows = flow === undefined ? model.flows : [model.flows[flow - 1]];
  // The page reads the flow from the hash with URLSearchParams, so the id is encoded as the page encodes it.
  const flowAddresses = flows.map(f => `- ${quoted(f.title)}: ${address}#flow=${encodeURIComponent(f.id)}`).join('\n');
  const part = flow === undefined
    ? `The map has ${model.flows.length} flow(s); you read all of them.`
    : `The map has ${model.flows.length} flows; you read flow ${flow}, ${quoted(flows[0].title)}, and other readers read the others, one after another.`;
  const values = {
    pageAddress: address, flowAddresses, title: quoted(model.title), mode: model.mode ?? 'design',
    part, steps: c.steps, elements: c.elements, cap: c.cap, details: c.details, unshown: c.unshown, views: c.views,
  };
  // One pass with a function: a value holding {cap} or $& is printed as typed, never filled again.
  return template.replace(SLOT, (m, k) => Object.hasOwn(values, k) ? String(values[k]) : m);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try { process.stdout.write(task(process.argv.slice(2)) + '\n'); }
  catch (e) { console.error(e.message); process.exit(e.exit ?? 1); }
}
