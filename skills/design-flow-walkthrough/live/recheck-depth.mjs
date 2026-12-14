#!/usr/bin/env node
// Compares the reader's own D counts with the map's, or with one flow's, and finds points left not asked under the cap: full, short with the message that sends it back once, or not given.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {snapshot} from './model.mjs';
import {counts} from './recheck-task.mjs';

const ARGS = 'the arguments are not place, or <review-folder> <report-file> [<flow-number>]';
const NO_FLOW = 'the map has no flow of that number';
const FLOW_NUMBER = /^[1-9]\d{0,3}$/;
const NO_PLACE = 'no private folder could be made';
const PREFIX = 'recheck-depth-';
const PLACED = /^recheck-depth-[A-Za-z0-9]{6}$/;
const TEMP = os.tmpdir();
const NO_MODEL = "the map's model.json cannot be read";
const NO_REPORT = 'the report file cannot be read';
const NO_COUNTS = 'the report has no D counts line';
const DETAILS = [/Change details read: (\d+) of \d+/g, /Change details: none on this map/];
const UNSHOWN = [/Elements no step shows, read: (\d+) of \d+/g, /Elements no step shows: none/];
const UNANSWERED = /not asked: 2 questions in a row went unanswered\.?[^\S\n]*$/m;
// The plain mark ends the line; a point with no box or arrow to ask on is at one of these places.
const PLAIN = /(?:^|\s)not asked\.?[^\S\n]*$/;
const UNTIED = /^[-*][^\S\n]+(?:Terms used here|The map at Fit|Only this flow \()/;
// A layout point on a box or an arrow; a page layout fault is listed, not asked.
const ON_ELEMENT = /\blayout: (?!page layout)/;
const AT_FIT = / at Fit \(zoom /;

const notGiven = why => [2, `Depth: not given: ${why}.`];
// Built from numbers and fixed text only: it goes to the reader word for word.
const ASK = k => `ask the ${k} point(s) your C marks plain not asked that name a box, an arrow or a step: go back to its view, select that box or arrow (for a step's own text, the arrow the step opens with) and ask it`;
const LAYOUT = m => `ask the ${m} layout point(s) on a box or an arrow that your F lists and neither B nor C holds: go back to that view, select that box or arrow and ask it with "layout: "`;
const todo = (k, m, r) => `${[k && ASK(k), m && LAYOUT(m)].filter(Boolean).join('; then ')}, as far as your ${r} press(es) left go`;
const message = (x, d, y, u, k, m, r) => x >= d && y >= u
  ? `Your report leaves points unasked while presses are left under the cap: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then ${todo(k, m, r)}, as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.`
  : `Your report reads ${x} of ${d} change details and ${y} of ${u} elements no step shows: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then read what D still lacks, as walk steps 3 and 5 say, opening each change detail with "Today → Planned ▸". ${k || m ? `Also ${todo(k, m, r)}. ` : ''}Ask as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.`;

// A section's list lines, from its heading to the next one.
function lines(text, from, to) {
  const rows = text.split(/\r?\n/), start = rows.findIndex(r => from.test(r));
  if (start < 0) return [];
  const end = rows.findIndex((r, i) => i > start && to.test(r));
  return rows.slice(start + 1, end < 0 ? undefined : end).filter(r => /^[-*][^\S\n]/.test(r));
}

// Presses are B's lines; a C line with the plain mark, at a place with a box, an arrow or a step, is one left not asked;
// so is each layout point on a box or an arrow in a step view of F past those B and C hold.
function unasked(text, limit) {
  const b = lines(text, /^B\. What I asked/, /^C\. Still unclear/), c = lines(text, /^C\. Still unclear/, /^D\. Steps/);
  const left = c.filter(r => PLAIN.test(r) && !UNTIED.test(r)).length;
  const inF = lines(text, /^F\. Layout/, /^Views looked at:/).filter(r => ON_ELEMENT.test(r) && !AT_FIT.test(r)).length;
  const held = b.filter(r => /\blayout: /.test(r)).length + c.filter(r => ON_ELEMENT.test(r) && !UNTIED.test(r)).length;
  const open = b.length < limit;
  return {presses: b.length, left: open ? left : 0, layout: open ? Math.max(0, inF - held) : 0};
}

// D's count line comes after its step lines, so the last count wins; a none form reads as 0, short on a map that has that kind.
function read(text, [counted, none]) {
  const found = [...text.matchAll(counted)].at(-1);
  return found ? Number(found[1]) : none.test(text) ? 0 : null;
}

const valid = args => (args.length === 2 || (args.length === 3 && FLOW_NUMBER.test(args[2]))) && !!args[0] && !!args[1];

function depth(args) {
  const [folder, file, number] = args;
  if (!valid(args)) return notGiven(ARGS);
  let model, map, text;
  try { model = snapshot(path.join(path.resolve(folder), 'model.json')).model; } catch { return notGiven(NO_MODEL); }
  if (number !== undefined && Number(number) > model.flows.length) return notGiven(NO_FLOW);
  map = counts(model, number === undefined ? undefined : Number(number));
  // Only a regular file: a pipe in its place would hang the read.
  try { text = fs.statSync(file).isFile() ? fs.readFileSync(file, 'utf8') : null; } catch { text = null; }
  if (text === null) return notGiven(NO_REPORT);
  const x = read(text, DETAILS), y = read(text, UNSHOWN);
  if (x === null || y === null) return notGiven(NO_COUNTS);
  const d = map.details, u = map.unshown, full = x >= d && y >= u, {presses, left, layout} = unasked(text, map.cap);
  const asked = left || layout ? ` Not asked: ${left} point(s) in C, ${layout} layout point(s) in F, ${presses} of ${map.cap} presses used.` : '';
  if (full && !asked) return [0, 'Depth: full.'];
  if (UNANSWERED.test(text)) return [0, `Depth: ${full ? 'full' : 'short'}; not sent back: the walk ended after 2 questions in a row went unanswered.`];
  const head = full ? `Depth: full: ${x} of ${d} change details, ${y} of ${u} elements no step shows.${asked}` : `Depth: short: ${x} of ${d} change details, ${y} of ${u} elements no step shows.${asked}`;
  return [1, `${head}\n${message(x, d, y, u, left, layout, map.cap - presses)}`];
}

// Only what place made: a real folder of that name in the temp dir, holding nothing but the report, which holds the reader's address.
function removePlace(file) {
  const report = path.resolve(file), dir = path.dirname(report);
  try {
    if (path.basename(report) !== 'report.md' || path.dirname(dir) !== path.resolve(TEMP) || !PLACED.test(path.basename(dir))) return;
    if (!fs.lstatSync(dir).isDirectory() || fs.readdirSync(dir).some(n => n !== 'report.md')) return;
    fs.rmSync(report, {force: true});
    fs.rmdirSync(dir);
  } catch {}
}

function place() {
  try { return [0, `Report file: ${path.join(fs.mkdtempSync(path.join(TEMP, PREFIX)), 'report.md')}`]; } catch { return notGiven(NO_PLACE); }
}

const args = process.argv.slice(2);
let code, out;
if (args.length === 1 && args[0] === 'place') [code, out] = place();
else try { [code, out] = depth(args); } finally { if (valid(args)) removePlace(args[1]); }
process.stdout.write(`${out}\n`);
process.exitCode = code;
