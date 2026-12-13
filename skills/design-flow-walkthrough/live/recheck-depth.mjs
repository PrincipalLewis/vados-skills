#!/usr/bin/env node
// Compares the reader's own D counts with the map's: full, short with the message that sends it back once, or not given.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {snapshot} from './model.mjs';
import {counts} from './recheck-task.mjs';

const ARGS = 'the arguments are not place, or <review-folder> <report-file>';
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

const notGiven = why => [2, `Depth: not given: ${why}.`];
// Built from numbers and fixed text only: it goes to the reader word for word.
const message = (x, d, y, u) => `Your report reads ${x} of ${d} change details and ${y} of ${u} elements no step shows: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then read what D still lacks, as walk steps 3 and 5 say, opening each change detail with "Today → Planned ▸". Ask as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.`;

// D's count line comes after its step lines, so the last count wins; a none form reads as 0, short on a map that has that kind.
function read(text, [counted, none]) {
  const found = [...text.matchAll(counted)].at(-1);
  return found ? Number(found[1]) : none.test(text) ? 0 : null;
}

function depth(args) {
  const [folder, file] = args;
  if (args.length !== 2 || !folder || !file) return notGiven(ARGS);
  let map, text;
  try { map = counts(snapshot(path.join(path.resolve(folder), 'model.json')).model); } catch { return notGiven(NO_MODEL); }
  // Only a regular file: a pipe in its place would hang the read.
  try { text = fs.statSync(file).isFile() ? fs.readFileSync(file, 'utf8') : null; } catch { text = null; }
  if (text === null) return notGiven(NO_REPORT);
  const x = read(text, DETAILS), y = read(text, UNSHOWN);
  if (x === null || y === null) return notGiven(NO_COUNTS);
  const d = map.details, u = map.unshown;
  if (x >= d && y >= u) return [0, 'Depth: full.'];
  if (UNANSWERED.test(text)) return [0, 'Depth: short; not sent back: the walk ended after 2 questions in a row went unanswered.'];
  return [1, `Depth: short: ${x} of ${d} change details, ${y} of ${u} elements no step shows.\n${message(x, d, y, u)}`];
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
else try { [code, out] = depth(args); } finally { if (args.length === 2 && args[1]) removePlace(args[1]); }
process.stdout.write(`${out}\n`);
process.exitCode = code;
