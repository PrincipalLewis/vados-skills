#!/usr/bin/env node
// Step 2's re-read: lists every claim the map makes, split into parts so each box and arrow is checked once, prints a checker's task, and counts its verdicts.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {snapshot} from './model.mjs';

const USAGE = 'Usage: node claim-check.mjs plan <map-folder>, or <map-folder> <part> [<checkout>...], or count <map-folder> <part> <report-file>';
const NO_PART = 'No such part: pass its number in the plan line, from 1.';
const NOT_CHECKOUT = "Not a checkout: pass a git checkout's folder; in explain mode, <folder>@<ref of the code before the PRs>.";
const NO_REPORT = 'The report file cannot be read.';
const LAYOUT = 'references/claim-check-task.md layout changed; update claim-check.mjs';
const TEMPLATE = fileURLToPath(new URL('../references/claim-check-task.md', import.meta.url));
const BLOCK = 'claim-check';
const FILL = ['title', 'mode', 'part', 'code', 'claims'];
const SLOT = /\{([^{}\n]*)\}/g;
const NUMBER = /^[1-9]\d{0,3}$/;
const REF = /^(?!-)[A-Za-z0-9._\/-]+$/;
// Claims and questions a part holds; not measured yet: set it from the first real map.
export const PART_CLAIMS = 40;
// People and results are in no code, so they get no "in the code" claim and no missing-arrow question.
const NO_CODE = ['actor', 'outcome'];
const IN_CODE = ['existing', 'changed', 'removed', 'uncertain'];
const VERDICT = /^\s*(?:[-*]\s+)?[*_`]{0,2}([CA]\d+)[*_`]{0,2}\s*:\s*(right|wrong|can['’]t check|none|missing)\b/i;
const VERDICTS = {C: ['right', 'wrong', "can't check"], A: ['none', 'missing', "can't check"]};

const refuse = (exit, message) => Object.assign(Error(message), {exit});
// Control and format characters go, so hidden text never reaches the checker; map text is quoted as data.
const plain = t => String(t).replace(/\r\n|[\t\n\r\v\f\u0085\u2028\u2029]/g, ' ').replace(/[\p{Cc}\p{Cf}]/gu, '');
const quoted = t => JSON.stringify(plain(t));

const ends = (model, e) => {
  const label = id => quoted(model.nodes.find(n => n.id === id)?.label ?? id);
  return `${label(e.from)} → ${label(e.to)}${e.label ? `: ${quoted(e.label)}` : ''}`;
};

function element(model, item) {
  const name = 'from' in item ? `Arrow ${ends(model, item)}` : `Box ${quoted(item.label)}`;
  return `${name} (${item.id}), ${item.status}, ${item.source ? `source: ${plain(item.source)}` : 'no source'}`;
}

// One unit is checked whole by one checker: a box, an arrow, a flow's texts, or the terms.
function claims(model, item) {
  const list = [], add = (kind, what, text) => text !== undefined && list.push({kind, text: `${what}: ${quoted(text)}`});
  const arrow = 'from' in item, today = IN_CODE.includes(item.status), coded = arrow || !NO_CODE.includes(item.level);
  // In explain mode a proposed element is code the PRs add, so it is in the code at its source's commit.
  const added = model.mode === 'explain' && item.status === 'proposed';
  if (coded && (added || (today && item.status !== 'uncertain'))) list.push({kind: added ? 'planned' : 'today', text: arrow ? 'this call is in the code' : 'this box is in the code'});
  // An uncertain element says what is not known, so its description is checked part by part.
  add(item.status === 'uncertain' ? 'mixed' : today ? 'today' : 'planned', 'description', item.description);
  const d = item.changeDetail;
  if (d) {
    add('mixed', 'why', d.why);
    for (const r of d.rows ?? []) {
      add('today', `row ${quoted(r.what)}, Today`, r.today);
      add('planned', `row ${quoted(r.what)}, Planned`, r.planned);
      for (const [v, t] of Object.entries(r.plannedByVariant ?? {})) add('planned', `row ${quoted(r.what)}, Planned (variant ${v})`, t);
    }
    (d.steps?.today ?? []).forEach((s, i) => add('today', `inner step ${i + 1}, Today${s.mark ? ` (${s.mark})` : ''}`, s.text));
    (d.steps?.planned ?? []).forEach((s, i) => add('planned', `inner step ${i + 1}, Planned${s.mark ? ` (${s.mark})` : ''}`, s.text));
  }
  add('mixed', 'explain', item.explain);
  for (const i of item.issues ?? []) list.push({kind: 'rule', text: `rule ${quoted(i.rule)}, written at ${quoted(i.source ?? '')}`});
  const questions = [];
  if (!arrow && item.source && (['existing', 'changed'].includes(item.status) || added) && coded) {
    const out = model.edges.filter(e => e.from === item.id).map(e => ends(model, e));
    questions.push({kind: 'arrows', text: `calls at this box's source that no arrow shows; the map's arrows from it: ${out.length ? out.join('; ') : 'none'}`});
  }
  return {head: element(model, item), list, questions};
}

function flowUnit(model, f) {
  const list = [], kind = id => {
    const s = model.edges.find(e => e.id === id)?.status;
    return s === 'existing' ? 'today' : s === 'proposed' ? 'planned' : 'mixed';
  };
  if (f.description !== undefined) list.push({kind: 'mixed', text: `description: ${quoted(f.description)}`});
  f.steps.forEach((s, i) => {
    if (s.text !== undefined) list.push({kind: kind(s.edge), text: `step ${i + 1} ${quoted(s.title ?? '')}, text: ${quoted(s.text)}`});
    if (s.change !== undefined) list.push({kind: 'mixed', text: `step ${i + 1}, what changes: ${quoted(s.change)}`});
  });
  return {head: `Flow ${quoted(f.title)} (${f.id})`, list, questions: []};
}

// Units in reading order: each flow's boxes and arrows as its steps meet them, then the flow's own texts; then what no step shows; then the terms.
function units(model) {
  const placed = new Set(), out = [], byId = new Map([...model.nodes, ...model.edges].map(i => [i.id, i]));
  const place = id => { const i = byId.get(id); if (i && !placed.has(i)) { placed.add(i); out.push(claims(model, i)); } };
  for (const f of model.flows) {
    for (const s of f.steps) { const e = byId.get(s.edge); if (e) { place(e.from); place(e.id); place(e.to); } }
    out.push(flowUnit(model, f));
  }
  for (const i of [...model.nodes, ...model.edges]) place(i.id);
  if (model.terms?.length) out.push({head: 'Terms used here', list: model.terms.map(t => ({kind: 'mixed', text: `term ${quoted(t.term)}: ${quoted(t.meaning)}`})), questions: []});
  return out.filter(u => u.list.length || u.questions.length);
}

// Parts of at most PART_CLAIMS claims and questions; a unit is never split. Ids run over the whole map: C for claims, A for questions.
export function parts(model) {
  const all = [];
  let c = 0, a = 0, cur = null;
  for (const u of units(model)) {
    const size = u.list.length + u.questions.length;
    if (!cur || (cur.size && cur.size + size > PART_CLAIMS)) all.push(cur = {size: 0, units: []});
    cur.size += size;
    cur.units.push({head: u.head, list: u.list.map(x => ({...x, id: `C${++c}`})), questions: u.questions.map(x => ({...x, id: `A${++a}`}))});
  }
  return all.map(p => ({...p, ids: p.units.flatMap(u => [...u.list, ...u.questions].map(x => x.id)), claims: p.units.reduce((s, u) => s + u.list.length, 0), questions: p.units.reduce((s, u) => s + u.questions.length, 0)}));
}

export function plan(model) {
  const p = parts(model), sum = k => p.reduce((s, x) => s + x[k], 0);
  return `Parts: ${p.length}. Claims: ${sum('claims')}; missing-arrow questions: ${sum('questions')}; at most ${PART_CLAIMS} a part.`;
}

function block() {
  const text = fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n');
  const found = [...text.matchAll(/^```([^\n`]*)\n([\s\S]*?)\n```$/gm)];
  if (found.length !== 1 || found[0][1] !== BLOCK) throw refuse(1, LAYOUT);
  const used = [...found[0][2].matchAll(SLOT)].map(m => m[1]);
  if (used.some(n => !FILL.includes(n)) || FILL.some(n => !used.includes(n))) throw refuse(1, LAYOUT);
  return found[0][2];
}

function checkouts(args, explain) {
  return args.map(arg => {
    const at = explain ? arg.lastIndexOf('@') : -1, dir = at > 0 ? arg.slice(0, at) : arg, ref = at > 0 ? arg.slice(at + 1) : undefined;
    if (explain && !REF.test(ref ?? '')) throw refuse(2, NOT_CHECKOUT);
    const full = path.resolve(dir);
    if (!fs.existsSync(full) || !fs.statSync(full).isDirectory() || !fs.existsSync(path.join(full, '.git'))) throw refuse(2, NOT_CHECKOUT);
    return explain ? `- ${full}: the code before the PRs is ${ref}` : `- ${full}`;
  });
}

function load(folder, number) {
  const {model} = snapshot(path.join(path.resolve(folder), 'model.json')), all = parts(model);
  if (Number(number) > all.length) throw refuse(2, NO_PART);
  return {model, all, part: all[Number(number) - 1], i: Number(number)};
}

function task(folder, number, rest) {
  const template = block(), {model, all, part, i} = load(folder, number), explain = model.mode === 'explain';
  const given = checkouts(rest, explain);
  const code = given.length ? `Checkouts of the code:\n${given.join('\n')}` : 'No checkout was given: mark each today claim and each question `can\'t check: no code`.';
  const lines = part.units.map(u => [u.head, ...[...u.list, ...u.questions].map(x => `- ${x.id} [${x.kind}] ${x.text}`)].join('\n'));
  const values = {
    title: quoted(model.title), mode: model.mode ?? 'design', code, claims: lines.join('\n\n'),
    part: `The map's claims are split into ${all.length} part(s), each read by its own checker at the same time; you read part ${i}: ${part.claims} claim(s) and ${part.questions} question(s).`,
  };
  return template.replace(SLOT, (m, k) => Object.hasOwn(values, k) ? String(values[k]) : m);
}

function count(folder, number, file) {
  const {part, i} = load(folder, number);
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { throw refuse(2, NO_REPORT); }
  const got = new Map();
  for (const line of text.split(/\r?\n/)) {
    const m = VERDICT.exec(line);
    if (!m) continue;
    const id = m[1].toUpperCase(), v = m[2].toLowerCase().replace('’', "'");
    if (part.ids.includes(id) && VERDICTS[id[0]].includes(v) && !got.has(id)) got.set(id, v);
  }
  const tally = (prefix, v) => [...got].filter(([id, x]) => id[0] === prefix && x === v).length;
  const missing = part.ids.filter(id => !got.has(id));
  const head = `Part ${i}: ${missing.length ? 'short' : 'full'}. Claims ${part.claims}: right ${tally('C', 'right')}, wrong ${tally('C', 'wrong')}, can't check ${tally('C', "can't check")}. Questions ${part.questions}: missing ${tally('A', 'missing')}, none ${tally('A', 'none')}, can't check ${tally('A', "can't check")}. No verdict: ${missing.length}.`;
  // Built from ids and fixed text only: it goes to the checker word for word.
  return missing.length ? `${head}\nYour report has no verdict line for ${missing.length} of your ids: ${missing.join(', ')}. Go on once: give one verdict line for each, as your task says. Your task and its rules all still hold.` : head;
}

function run(args) {
  if (args[0] === 'plan' && args.length === 2 && args[1]) return plan(snapshot(path.join(path.resolve(args[1]), 'model.json')).model);
  if (args[0] === 'count' && args.length === 4 && args[1] && NUMBER.test(args[2]) && args[3]) return count(args[1], args[2], args[3]);
  if (args.length >= 2 && args[0] && !['plan', 'count'].includes(args[0]) && NUMBER.test(args[1])) return task(args[0], args[1], args.slice(2));
  throw refuse(2, USAGE);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try { process.stdout.write(run(process.argv.slice(2)) + '\n'); }
  catch (e) { console.error(e.message); process.exit(e.exit ?? 1); }
}
