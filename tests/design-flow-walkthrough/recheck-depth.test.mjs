import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = path.join(skill, 'live', 'recheck-depth.mjs');
const example = path.join(skill, 'references/example-model.json');

const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 30000 });
// One line, so a failure can be read from the workflow's log.
const said = r => `actual ${JSON.stringify({ status: r.status, stdout: r.stdout, stderr: r.stderr })}`;

const FULL = 'Depth: full.\n';
const UNANSWERED = 'Depth: short; not sent back: the walk ended after 2 questions in a row went unanswered.\n';
const SHORT = (x, d, y, u) => `Depth: short: ${x} of ${d} change details, ${y} of ${u} elements no step shows.\n`;
const MESSAGE = (x, d, y, u) => `Your report reads ${x} of ${d} change details and ${y} of ${u} elements no step shows: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then read what D still lacks, as walk steps 3 and 5 say, opening each change detail with "Today → Planned ▸". Ask as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.\n`;
const NOT_GIVEN = why => `Depth: not given: ${why}.\n`;
const ARGS = 'the arguments are not place, or <review-folder> <report-file> [<flow-number>]';
const NO_FLOW = 'the map has no flow of that number';
const NO_MODEL = "the map's model.json cannot be read";
const NO_REPORT = 'the report file cannot be read';
const NO_COUNTS = 'the report has no D counts line';
const NO_PLACE = 'no private folder could be made';
const MARK = 'not asked: 2 questions in a row went unanswered';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
// The example's 9 change details gone; its 5 elements no step shows stay.
const noDetails = m => {
  const strip = ({ changeDetail, ...rest }) => rest;
  return { ...m, nodes: m.nodes.map(strip), edges: m.edges.map(strip) };
};
// The example's 5 elements no step shows gone; 8 change details stay.
const noUnshown = m => {
  const gone = ['orders', 'catalog', 'product_svc', 'product_store', 'merge'];
  return {
    ...m,
    nodes: m.nodes.filter(n => !gone.includes(n.id)).map(({ parent, ...n }) => (parent && !gone.includes(parent) ? { ...n, parent } : n)),
    edges: m.edges.filter(e => !gone.includes(e.id)),
    flows: m.flows.map(f => ({ ...f, steps: f.steps.map(s => (s.also ? { ...s, also: s.also.filter(x => !gone.includes(x)) } : s)) })),
  };
};

function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'depth-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
  return dir;
}

// A map folder from the example, and the report written beside it, outside the folder.
function setup(t, text, change = m => m) {
  const dir = scratch(t), map = path.join(dir, 'map'), file = path.join(dir, 'report.txt');
  fs.mkdirSync(map);
  fs.writeFileSync(path.join(map, 'model.json'), JSON.stringify(change(read(example))));
  if (text !== undefined) fs.writeFileSync(file, text);
  return { map, file };
}

// Made up, in the task's report form.
const report = ({ counts = ['Change details read: 9 of 9. Elements no step shows, read: 5 of 5.'], c = ['- Terms used here: "fallback" is not in the list. not asked'], b = ['None asked.'], f = ['- Open the cart 1: clear.'] } = {}) => [
  'A. What was unclear',
  '- tax (Tax unavailable, step 2): which rate the fallback uses.',
  '',
  'B. What I asked',
  ...b,
  '',
  'C. Still unclear',
  ...c,
  '',
  'D. Steps',
  '- Open the cart 1, Open the cart: clear. The app opens the cart.',
  '- Tax unavailable 2, Load the cart: mostly clear. The load is named but not shown.',
  ...counts,
  '',
  'E. Setup',
  '- Tools used: mcp__Claude_Browser__computer 40 (screenshot 20, left_click 20).',
  '',
  'F. Layout',
  ...f,
  'Views looked at: 12 of 12.',
].join('\n');

test('full: both counts at the map\'s exits 0 with one line', t => {
  const { map, file } = setup(t, report()), r = run(map, file);
  assert.deepEqual([r.status, r.stdout, r.stderr], [0, FULL, ''], said(r));
});

test('full: a count over the map\'s is full too, and the 2-in-a-row mark changes nothing when full', t => {
  const { map, file } = setup(t, report({ counts: ['Change details read: 11 of 9. Elements no step shows, read: 5 of 5.'], c: [`- merge (no step): what it merges. ${MARK}`] }));
  const r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
});

test('short: exit 1, the counts line, then the message word for word', t => {
  const { map, file } = setup(t, report({ counts: ['Change details read: 5 of 9. Elements no step shows, read: 1 of 5.'] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout, r.stderr], [1, SHORT(5, 9, 1, 5) + MESSAGE(5, 9, 1, 5), ''], said(r));
  assert.equal(r.stdout.split('\n').length, 3, said(r));
});

test('short on one kind alone is short', t => {
  for (const [counts, want] of [
    ['Change details read: 9 of 9. Elements no step shows, read: 4 of 5.', [9, 9, 4, 5]],
    ['Change details read: 8 of 9. Elements no step shows, read: 5 of 5.', [8, 9, 5, 5]],
  ]) {
    const { map, file } = setup(t, report({ counts: [counts] })), r = run(map, file);
    assert.deepEqual([r.status, r.stdout], [1, SHORT(...want) + MESSAGE(...want)], said(r));
  }
});

test("the targets come from the map's model.json, not from the report's of N", t => {
  const { map, file } = setup(t, report({ counts: ['Change details read: 3 of 3. Elements no step shows, read: 2 of 2.'] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [1, SHORT(3, 9, 2, 5) + MESSAGE(3, 9, 2, 5)], said(r));
});

test('the two counts on two lines, and Windows line ends, read the same', t => {
  const text = report({ counts: ['Change details read: 3 of 9.', 'Elements no step shows, read: 1 of 5.'] }).replaceAll('\n', '\r\n');
  const { map, file } = setup(t, text), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [1, SHORT(3, 9, 1, 5) + MESSAGE(3, 9, 1, 5)], said(r));
});

test('short with a C line ending in the 2-in-a-row mark: exit 0, not sent back', t => {
  for (const end of ['', '.', ' ']) {
    const c = ['- tax (Tax unavailable, step 2): which rate the fallback uses. no answer in time', `- merge (no step): what it merges. ${MARK}${end}`];
    const { map, file } = setup(t, report({ counts: ['Change details read: 1 of 9. Elements no step shows, read: 1 of 5.'], c })), r = run(map, file);
    assert.deepEqual([r.status, r.stdout], [0, UNANSWERED], said(r));
  }
});

test('the mark inside a line, not at its end, does not stop the send-back', t => {
  const c = [`- merge (no step): I read that "${MARK}" is a mark, then asked.`];
  const { map, file } = setup(t, report({ counts: ['Change details read: 1 of 9. Elements no step shows, read: 1 of 5.'], c })), r = run(map, file);
  assert.equal(r.status, 1, said(r));
});

test('none forms: a map with no change details is full on that kind', t => {
  const { map, file } = setup(t, report({ counts: ['Change details: none on this map. Elements no step shows, read: 5 of 5.'] }), noDetails), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
  const zero = setup(t, report({ counts: ['Change details read: 0 of 0. Elements no step shows, read: 5 of 5.'] }), noDetails), z = run(zero.map, zero.file);
  assert.deepEqual([z.status, z.stdout], [0, FULL], said(z));
});

test('none forms: a map with no element no step shows is full on that kind; short on the other gives 0 of 0', t => {
  const full = setup(t, report({ counts: ['Change details read: 8 of 8.', 'Elements no step shows: none.'] }), noUnshown), f = run(full.map, full.file);
  assert.deepEqual([f.status, f.stdout], [0, FULL], said(f));
  const short = setup(t, report({ counts: ['Change details read: 2 of 8. Elements no step shows: none.'] }), noUnshown), s = run(short.map, short.file);
  assert.deepEqual([s.status, s.stdout], [1, SHORT(2, 8, 0, 0) + MESSAGE(2, 8, 0, 0)], said(s));
});

test('none forms: both none on a map with neither is full', t => {
  const { map, file } = setup(t, report({ counts: ['Change details: none on this map. Elements no step shows: none.'] }), m => noDetails(noUnshown(m))), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
});

test('a none form on a map that has that kind counts as 0 read', t => {
  const { map, file } = setup(t, report({ counts: ['Change details: none on this map. Elements no step shows: none.'] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [1, SHORT(0, 9, 0, 5) + MESSAGE(0, 9, 0, 5)], said(r));
});

test('missing D counts: exit 2, one line, also for the stopped form and for one half alone', t => {
  for (const counts of [[], ['Change details read: not given. Elements no step shows, read: not given.'], ['Change details read: 9 of 9.'], ['Elements no step shows, read: 5 of 5.'], ['Change details read: all of 9. Elements no step shows, read: 5 of 5.']]) {
    const { map, file } = setup(t, report({ counts })), r = run(map, file);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_GIVEN(NO_COUNTS), ''], said(r));
  }
  const empty = setup(t, ''), e = run(empty.map, empty.file);
  assert.deepEqual([e.status, e.stdout], [2, NOT_GIVEN(NO_COUNTS)], said(e));
  const line = setup(t, 'Could not open the page: an error page.'), l = run(line.map, line.file);
  assert.deepEqual([l.status, l.stdout], [2, NOT_GIVEN(NO_COUNTS)], said(l));
});

test('bad arguments: exit 2 with one line, and nothing from the report reaches the output', t => {
  const { map, file } = setup(t, report());
  for (const args of [[], [map], [map, file, 'more'], ['', file], [map, '']]) {
    const r = run(...args);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_GIVEN(ARGS), ''], said(r));
  }
});

test("a folder with no readable model, or a report that cannot be read: exit 2 with one line", t => {
  const { map, file } = setup(t, report());
  const bad = setup(t, report(), m => ({ ...m, nodes: [] }));
  for (const [args, why] of [
    [[path.join(map, 'no-such-folder'), file], NO_MODEL],
    [[file, file], NO_MODEL],
    [[bad.map, bad.file], NO_MODEL],
    [[map, path.join(map, 'no-such-report.txt')], NO_REPORT],
    [[map, map], NO_REPORT],
  ]) {
    const r = run(...args);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_GIVEN(why), ''], said(r));
  }
});

test('place makes a private folder in the temp dir and prints its report path; the check reads it, then deletes that folder', t => {
  const { map } = setup(t, report());
  const r = run('place');
  const m = /^Report file: (.+)\n$/.exec(r.stdout);
  assert.ok(r.status === 0 && m && r.stderr === '', said(r));
  const dir = path.dirname(m[1]);
  assert.equal(path.dirname(dir), path.resolve(os.tmpdir()), said(r));
  assert.ok(path.basename(dir).startsWith('recheck-depth-') && path.basename(m[1]) === 'report.md', said(r));
  if (process.platform !== 'win32') assert.equal(fs.statSync(dir).mode & 0o777, 0o700, 'the folder is not private');
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(m[1], report());
  const c = run(map, m[1]);
  assert.deepEqual([c.status, c.stdout], [0, FULL], said(c));
  assert.ok(!fs.existsSync(dir), 'the folder place made is still there after the check');
});

// A folder place made; removed after the test whatever the check did.
function placed(t) {
  const r = run('place');
  const m = /^Report file: (.+)\n$/.exec(r.stdout);
  assert.ok(r.status === 0 && m, said(r));
  t.after(() => fs.rmSync(path.dirname(m[1]), { recursive: true, force: true }));
  return { file: m[1], dir: path.dirname(m[1]) };
}

test('the check deletes a placed folder on every exit: full, short, not given', t => {
  const { map } = setup(t, report());
  for (const [text, code] of [[report(), 0], [report({ counts: ['Change details read: 3 of 9. Elements no step shows, read: 1 of 5.'] }), 1], ['no counts here\n', 2]]) {
    const { file, dir } = placed(t);
    fs.writeFileSync(file, text);
    const r = run(map, file);
    assert.equal(r.status, code, said(r));
    assert.ok(!fs.existsSync(dir), `exit ${code} left the placed folder`);
  }
});

test('the check deletes nothing place did not make, clause by clause', t => {
  const { map, file: outside } = setup(t, report());
  const keep = [];
  // Another file name in a placed folder.
  const a = placed(t), other = path.join(a.dir, 'notes.md');
  fs.writeFileSync(other, report());
  keep.push([other, other]);
  // A placed folder that holds more than the report.
  const b = placed(t);
  fs.writeFileSync(b.file, report());
  fs.writeFileSync(path.join(b.dir, 'extra.txt'), 'x');
  keep.push([b.file, b.file]);
  // report.md in a folder of that name one level below the temp dir.
  const nested = path.join(scratch(t), 'recheck-depth-abcdef');
  fs.mkdirSync(nested);
  fs.writeFileSync(path.join(nested, 'report.md'), report());
  keep.push([path.join(nested, 'report.md'), path.join(nested, 'report.md')]);
  // A folder in the temp dir whose name only starts like a placed one.
  const longer = fs.mkdtempSync(path.join(os.tmpdir(), 'recheck-depth-keep-'));
  t.after(() => fs.rmSync(longer, { recursive: true, force: true }));
  fs.writeFileSync(path.join(longer, 'report.md'), report());
  keep.push([path.join(longer, 'report.md'), path.join(longer, 'report.md')]);
  // A report outside any such folder.
  keep.push([outside, outside]);
  if (process.platform !== 'win32') {
    // A link of a placed name in the temp dir, to a folder holding a report.
    const target = scratch(t), link = path.join(os.tmpdir(), `recheck-depth-${Math.random().toString(36).slice(2, 8).padEnd(6, 'x')}`);
    fs.writeFileSync(path.join(target, 'report.md'), report());
    fs.symlinkSync(target, link);
    t.after(() => fs.rmSync(link, { force: true }));
    keep.push([path.join(link, 'report.md'), path.join(target, 'report.md')]);
  }
  for (const [arg, kept] of keep) {
    const r = run(map, arg);
    assert.equal(r.status, 0, said(r));
    assert.ok(fs.existsSync(kept), `${kept} was deleted`);
  }
});

test('place with no temp dir to make its folder in: exit 2, not given', t => {
  // os.tmpdir() reads TMPDIR only off Windows.
  if (process.platform === 'win32') return;
  const base = scratch(t);
  const r = spawnSync(process.execPath, [script, 'place'], { encoding: 'utf8', timeout: 30000, env: { ...process.env, TMPDIR: path.join(base, 'missing') } });
  assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_GIVEN(NO_PLACE), ''], said(r));
  assert.deepEqual(fs.readdirSync(base), [], 'place made something');
});

test('the check deletes a placed folder whose report was never written', t => {
  const { map } = setup(t, report());
  const { file, dir } = placed(t);
  const r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [2, NOT_GIVEN(NO_REPORT)], said(r));
  assert.ok(!fs.existsSync(dir), 'the placed folder is still there');
});

test('a call that is neither place nor the check leaves a placed folder alone', t => {
  const { map } = setup(t, report());
  const { file, dir } = placed(t);
  fs.writeFileSync(file, report());
  for (const args of [[file], [map, file, 'extra']]) {
    const r = run(...args);
    assert.deepEqual([r.status, r.stdout], [2, NOT_GIVEN(ARGS)], said(r));
    assert.ok(fs.existsSync(file) && fs.existsSync(dir), `${args.length} argument(s) deleted the placed report or its folder`);
  }
});

test('the counts come from counts() in recheck-task.mjs, imported, not copied', () => {
  const code = fs.readFileSync(script, 'utf8');
  const imports = [...code.matchAll(/^import\s[^;]*?from\s+'([^']+)'/gm)].map(m => m[1]);
  assert.ok(imports.includes('./recheck-task.mjs'), 'recheck-depth.mjs does not import recheck-task.mjs');
  for (const name of imports) assert.ok(name.startsWith('node:') || ['./model.mjs', './recheck-task.mjs'].includes(name), `imports ${name}`);
  assert.match(code, /\bcounts\(/, 'recheck-depth.mjs does not call counts()');
  assert.doesNotMatch(code, /changeDetail|unshownIds|\.steps\b/, 'recheck-depth.mjs counts the map itself');
});

const ASK = k => `ask the ${k} point(s) your C marks plain not asked that name a box, an arrow or a step: go back to its view, select that box or arrow (for a step's own text, the arrow the step opens with) and ask it`;
const LAYOUT = m => `ask the ${m} layout point(s) on a box or an arrow that your F lists and neither B nor C holds: go back to that view, select that box or arrow and ask it with "layout: "`;
const TODO = (k, m, r) => `${[k && ASK(k), m && LAYOUT(m)].filter(Boolean).join('; then ')}, as far as your ${r} press(es) left go`;
const ASKED = (k, m, r) => `Your report leaves points unasked while presses are left under the cap: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then ${TODO(k, m, r)}, as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.\n`;
const LEFT = (k, m, b, c) => ` Not asked: ${k} point(s) in C, ${m} layout point(s) in F, ${b} of ${c} presses used.`;
const TIED = '- tax (Tax unavailable, step 2): which rate the fallback uses. not asked';
const PRESS = '- tax (Tax unavailable, step 2), Ask / comment (ref_12). Reason: the rate is unnamed. Answer: the saved rate. Re-reads: 2.';

test('full counts with a box point marked plain not asked, presses left: exit 1, the counts and the not-asked numbers, then the ask message', t => {
  const { map, file } = setup(t, report({ c: [TIED] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout, r.stderr], [1, `Depth: full: 9 of 9 change details, 5 of 5 elements no step shows.${LEFT(1, 0, 0, 10)}\n${ASKED(1, 0, 10)}`, ''], said(r));
});

test('short counts and a point left not asked: one message asks both', t => {
  const { map, file } = setup(t, report({ counts: ['Change details read: 3 of 9. Elements no step shows, read: 1 of 5.'], c: [TIED, TIED.replace('tax', 'calc')], b: [PRESS] })), r = run(map, file);
  const both = MESSAGE(3, 9, 1, 5).replace('Ask as the task says;', `Also ${TODO(2, 0, 9)}. Ask as the task says;`);
  assert.deepEqual([r.status, r.stdout], [1, `${SHORT(3, 9, 1, 5).trimEnd()}${LEFT(2, 0, 1, 10)}\n${both}`], said(r));
});

test('not counted as left: places with no box or arrow, the other marks, and a C at the cap', t => {
  const c = ['- Terms used here: "rate" is not in the list. not asked', '- The map at Fit: the labels are small. not asked', '- Only this flow (Open the cart, step 1): boxes run off the edge. not asked: page layout', '- tax (Tax unavailable, step 2): which rate. not asked: cap of 10 reached', '- calc (Open the cart, step 3): what it rounds. answered; still unclear after the answer'];
  const { map, file } = setup(t, report({ c })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
  const full = setup(t, report({ c: [TIED], b: Array(10).fill(PRESS) })), f = run(full.map, full.file);
  assert.deepEqual([f.status, f.stdout], [0, FULL], said(f));
});

test('full counts, a point left not asked and the 2-in-a-row mark: exit 0, not sent back', t => {
  const { map, file } = setup(t, report({ c: [TIED, `- merge (no step): what it merges. ${MARK}`] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout], [0, 'Depth: full; not sent back: the walk ended after 2 questions in a row went unanswered.\n'], said(r));
});

test("a flow number compares with that flow's counts and cap, and still deletes a placed folder", t => {
  const { map, file } = setup(t, report({ counts: ['Change details read: 7 of 7. Elements no step shows, read: 1 of 1.'] }));
  const r = run(map, file, '1');
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
  const short = setup(t, report({ counts: ['Change details read: 2 of 7. Elements no step shows, read: 0 of 1.'], c: [TIED] })), s = run(short.map, short.file, '1');
  assert.equal(s.stdout.split('\n')[0], `${SHORT(2, 7, 0, 1).trimEnd()}${LEFT(1, 0, 0, 8)}`, said(s));
  const { file: placedFile, dir } = placed(t);
  fs.writeFileSync(placedFile, report());
  const p = run(map, placedFile, '2');
  assert.deepEqual([p.status, p.stdout], [0, FULL], said(p));
  assert.ok(!fs.existsSync(dir), 'a check with a flow number left the placed folder');
});

test('a flow number past the last flow: exit 2, not given', t => {
  const { map, file } = setup(t, report()), r = run(map, file, '3');
  assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_GIVEN(NO_FLOW), ''], said(r));
});

const COVERED = '- Open the cart 1: layout: the "load" label is covered by the Cart box.';

test('a layout point on a box or arrow in F that B and C do not hold sends back once, both left kinds in one message', t => {
  const { map, file } = setup(t, report({ f: [COVERED] })), r = run(map, file);
  assert.deepEqual([r.status, r.stdout, r.stderr], [1, `Depth: full: 9 of 9 change details, 5 of 5 elements no step shows.${LEFT(0, 1, 0, 10)}\n${ASKED(0, 1, 10)}`, ''], said(r));
  const both = setup(t, report({ c: [TIED], f: [COVERED, COVERED.replace('cart 1', 'cart 2')] })), s = run(both.map, both.file);
  assert.deepEqual([s.status, s.stdout], [1, `Depth: full: 9 of 9 change details, 5 of 5 elements no step shows.${LEFT(1, 2, 0, 10)}\n${ASKED(1, 2, 10)}`], said(s));
});

test('not counted from F: page layout, a view at Fit, a layout point asked in B or kept in C, and any past the cap', t => {
  const f = ['- Open the cart 2: layout: page layout, not fixable by moving boxes. Cart runs off the right edge.', '- Open the cart at Fit (zoom 31%): layout: text unreadable.', COVERED, COVERED.replace('cart 1', 'cart 3')];
  const b = [PRESS.replace('Reason: the rate is unnamed.', 'Reason: layout: the "load" label is covered.')];
  const c = ['- calc (Open the cart, step 3): layout: the "sum" label is cut at the edge. not asked'];
  const held = setup(t, report({ f, b, c: [...c.map(l => l.replace(' not asked', ' answered; still unclear after the answer'))] }));
  const asked = run(held.map, held.file);
  assert.deepEqual([asked.status, asked.stdout], [0, FULL], said(asked));
  const untied = setup(t, report({ f: [COVERED], c: ['- The map at Fit: layout: the labels overlap. not asked'] })), u = run(untied.map, untied.file);
  assert.equal(u.stdout.split('\n')[0], `Depth: full: 9 of 9 change details, 5 of 5 elements no step shows.${LEFT(0, 1, 0, 10)}`, `a C line at The map at Fit cancelled a step view's point: ${said(u)}`);
  const capped = setup(t, report({ f: [COVERED], b: Array(10).fill(PRESS) })), r = run(capped.map, capped.file);
  assert.deepEqual([r.status, r.stdout], [0, FULL], said(r));
});
