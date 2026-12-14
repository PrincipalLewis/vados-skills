import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parts, PART_CLAIMS } from '../../skills/design-flow-walkthrough/live/claim-check.mjs';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = path.join(skill, 'live/claim-check.mjs');
const example = path.join(skill, 'references/example-model.json');
const template = fs.readFileSync(path.join(skill, 'references/claim-check-task.md'), 'utf8');
const USAGE = 'Usage: node claim-check.mjs plan <map-folder>, or <map-folder> <part> [<checkout>...], or count <map-folder> <part> <report-file>';
const NO_PART = 'No such part: pass its number in the plan line, from 1.';
const NOT_CHECKOUT = "Not a checkout: pass a git checkout's folder; in explain mode, <folder>@<ref of the code before the PRs>.";
const NO_REPORT = 'The report file cannot be read.';
const LAYOUT = 'references/claim-check-task.md layout changed; update claim-check.mjs';
const SRC = 'https://example.com/shop/blob/0123abc/cart/service.ts#L10-L40';
const HEAD = /\(([\w-]+)\), (?:existing|proposed|changed|removed|uncertain), /;

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const run = (args, s = script) => spawnSync(process.execPath, [s, ...args], { encoding: 'utf8', timeout: 120000 });
const said = r => `actual ${JSON.stringify({ status: r.status, stdout: r.stdout, stderr: r.stderr })}`;

function scratch(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'claim-check-')));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function map(t, change = m => m) {
  const dir = path.join(scratch(t), 'map');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'model.json'), JSON.stringify(change(read(example))));
  return dir;
}

function checkout(t) {
  const dir = path.join(scratch(t), 'repo');
  fs.mkdirSync(path.join(dir, '.git'), { recursive: true });
  return dir;
}

function refused(r, status, line) {
  assert.deepEqual([r.status, r.stderr, r.stdout], [status, `${line}\n`, ''], said(r));
}

const withSources = m => ({ ...m, nodes: m.nodes.map(n => ['app', 'cart_api', 'cart_svc', 'tax'].includes(n.id) ? { ...n, source: SRC } : n) });

test('plan prints the parts and the counts, and writes nothing', t => {
  const dir = map(t), before = fs.readdirSync(dir);
  const r = run(['plan', dir]);
  assert.deepEqual([r.status, r.stdout, r.stderr], [0, `Parts: 2. Claims: 67; missing-arrow questions: 0; at most ${PART_CLAIMS} a part.\n`, ''], said(r));
  assert.deepEqual(fs.readdirSync(dir), before, 'plan wrote into the map folder');
});

test('each box and arrow is in exactly one part, ids run once over the map, and a part holds at most the cap unless one unit is bigger', () => {
  const m = withSources(read(example)), all = parts(m);
  const heads = all.flatMap(p => p.units.map(u => HEAD.exec(u.head)?.[1]).filter(Boolean));
  assert.deepEqual([...heads].sort(), [...m.nodes, ...m.edges].map(i => i.id).sort());
  const ids = all.flatMap(p => p.ids);
  assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
  assert.deepEqual(ids.filter(i => i[0] === 'C'), ids.filter(i => i[0] === 'C').map((_, k) => `C${k + 1}`));
  for (const p of all) assert.ok(p.size <= PART_CLAIMS || p.units.length === 1, `a part of ${p.size}`);
  assert.deepEqual(all.flatMap(p => p.units.map(u => u.head)).filter(h => h.startsWith('Flow ')), ['Flow "Open the cart" (main)', 'Flow "Tax unavailable" (degraded)']);
});

test('a box with a source gets one missing-arrow question naming its arrows; people, results and uncertain boxes get no "in the code" claim', () => {
  const units = parts(withSources(read(example))).flatMap(p => p.units), unit = id => units.find(u => HEAD.exec(u.head)?.[1] === id);
  assert.equal(unit('cart_svc').questions.length, 1);
  assert.match(unit('cart_svc').questions[0].text, /^calls at this box's source that no arrow shows; the map's arrows from it: "CartService" → "products DB": "read product rows"; /);
  assert.equal(unit('cart_api').questions.length, 1);
  for (const id of ['app', 'tax', 'result']) assert.equal(unit(id).questions.length, 0, id);
  for (const id of ['app', 'tax', 'result']) assert.ok(!unit(id).list.some(c => c.text === 'this box is in the code'), id);
  assert.deepEqual(unit('tax').list.map(c => c.kind), ['mixed']);
  assert.deepEqual(unit('cart_svc').list.slice(0, 4).map(c => `${c.kind} ${c.text}`), ['today this box is in the code', 'today description: "Loads the cart for the signed-in user."', 'mixed why: "The cart must show tax per item; today it returns prices only, so the app cannot show tax."', 'today row "returns", Today: "cart items with prices"']);
});

test("a part's task: the part line, the checkouts, its claims as data, and no slot left", t => {
  const dir = map(t), repo = checkout(t);
  const r = run([dir, '1', repo]);
  assert.equal(r.status, 0, said(r));
  for (const s of ['you read part 1: 39 claim(s) and 0 question(s).', `Checkouts of the code:\n- ${repo}`, 'Box "Mobile app" (app), existing, no source\n- C1 [today] description: "Opens the cart."', '- C26 [rule] rule "Cross-domain access goes through the owning service; no shared databases.", written at "Illustrative rule"']) assert.ok(r.stdout.includes(s), `no ${s}: ${said(r)}`);
  assert.doesNotMatch(r.stdout, /\{(?:title|mode|part|code|claims)\}/, said(r));
  assert.ok(!r.stdout.includes('C40 '), 'part 1 holds a claim of part 2');
  const none = run([dir, '2']);
  assert.ok(none.stdout.includes("No checkout was given: mark each today claim and each question `can't check: no code`."), said(none));
});

test('in explain mode each checkout names the code before the PRs; without it, or with no .git, it is refused', t => {
  const dir = map(t, m => ({ ...m, mode: 'explain' })), repo = checkout(t);
  const ok = run([dir, '1', `${repo}@main`]);
  assert.ok(ok.stdout.includes(`- ${repo}: the code before the PRs is main`), said(ok));
  for (const arg of [repo, `${repo}@`, `${repo}@-x`]) refused(run([dir, '1', arg]), 2, NOT_CHECKOUT);
  refused(run([map(t), '1', path.dirname(repo)]), 2, NOT_CHECKOUT);
});

test('in explain mode a proposed box or arrow is code the PRs add: an "in the code" planned claim, and a question for a box with a source', () => {
  const m = { ...read(example), mode: 'explain' };
  m.nodes = m.nodes.map(n => n.id === 'tax' ? { ...n, status: 'proposed', source: SRC } : n);
  const units = parts(m).flatMap(p => p.units), unit = id => units.find(u => HEAD.exec(u.head)?.[1] === id);
  assert.deepEqual(unit('tax').list[0], { kind: 'planned', text: 'this box is in the code', id: unit('tax').list[0].id });
  assert.equal(unit('tax').questions.length, 1);
  assert.deepEqual(unit('calc').list[0], { kind: 'planned', text: 'this call is in the code', id: unit('calc').list[0].id });
  assert.ok(!unit('result').list.some(c => c.text === 'this box is in the code'), 'a result got an "in the code" claim');
  const design = parts(read(example)).flatMap(p => p.units).find(u => HEAD.exec(u.head)?.[1] === 'calc');
  assert.ok(!design.list.some(c => c.text === 'this call is in the code'), 'a design-mode proposed arrow got an "in the code" claim');
});

test('map text with control characters or a slot name is printed as typed, without the hidden characters', t => {
  const dir = map(t, m => ({ ...m, nodes: m.nodes.map(n => n.id === 'app' ? { ...n, description: 'Opens {claims} $& the\u0007 cart\u200b.' } : n) }));
  const r = run([dir, '1']);
  assert.ok(r.stdout.includes('- C1 [today] description: "Opens {claims} $& the cart."'), said(r));
});

test('count: a full report is one line; a short one adds the send-back line with its ids; other ids, other words and later lines do not count', t => {
  const dir = map(t), file = path.join(scratch(t), 'report.md');
  const ids = parts(read(example))[0].ids;
  fs.writeFileSync(file, ids.map((id, k) => k === 1 ? `- **${id}**: wrong: a.ts:3: no such call` : k === 2 ? `${id}: can’t check: no code` : `${id}: right: a.ts:${k}`).join('\n'));
  const full = run(['count', dir, '1', file]);
  assert.deepEqual([full.status, full.stdout], [0, "Part 1: full. Claims 39: right 37, wrong 1, can't check 1. Questions 0: missing 0, none 0, can't check 0. No verdict: 0.\n"], said(full));
  fs.writeFileSync(file, ['C1: right: a.ts:1', 'C1: wrong: a.ts:1: x', 'C2: maybe', 'C40: right: b.ts:2', 'A1: none', ...ids.slice(3).map(id => `${id}: right: a.ts:9`)].join('\n'));
  const short = run(['count', dir, '1', file]);
  assert.equal(short.status, 0, said(short));
  assert.deepEqual(short.stdout.split('\n'), ["Part 1: short. Claims 39: right 37, wrong 0, can't check 0. Questions 0: missing 0, none 0, can't check 0. No verdict: 2.", 'Your report has no verdict line for 2 of your ids: C2, C3. Go on once: give one verdict line for each, as your task says. Your task and its rules all still hold.', '']);
});

test('a wrong command line, a part past the last and an unreadable report each exit 2 with their line', t => {
  const dir = map(t);
  for (const args of [[], [dir], ['plan'], ['plan', dir, 'x'], [dir, '0'], [dir, 'x'], ['count', dir, '1'], ['count', dir, 'x', 'r.md'], ['count', dir, '1', 'r.md', 'x']]) refused(run(args), 2, USAGE);
  refused(run([dir, '3']), 2, NO_PART);
  refused(run(['count', dir, '1', path.join(dir, 'none.md')]), 2, NO_REPORT);
});

test('a template with a slot the script does not fill, or a second block, exits 1 with the layout line', t => {
  for (const changed of [template.replace('{claims}', '{claims} {other}'), template.replace('{code}', ''), `${template}\n\`\`\`x\ny\n\`\`\`\n`]) {
    const root = scratch(t);
    for (const sub of ['live', 'references']) fs.mkdirSync(path.join(root, sub));
    for (const f of ['claim-check.mjs', 'model.mjs']) fs.copyFileSync(path.join(skill, 'live', f), path.join(root, 'live', f));
    fs.writeFileSync(path.join(root, 'references', 'claim-check-task.md'), changed);
    refused(run([map(t), '1'], path.join(root, 'live', 'claim-check.mjs')), 1, LAYOUT);
  }
});

test('the session steps: plan, every task before the calls, all at once, the count with one send-back, the code read before a fix, the model check, the chat line', () => {
  const doc = fs.readFileSync(path.join(skill, 'references/claim-check.md'), 'utf8');
  let at = 0;
  for (const s of [
    '`node "<skill>/live/claim-check.mjs" plan "<folder>"`', '`node "<skill>/live/claim-check.mjs" "<folder>" {i} <checkout>...`', 'Print every task before the first Agent call.',
    'The Agent calls go in one message, one a part', 'count "<folder>" {i} "<report-file>"', 'by its agent id with SendMessage, once',
    'read the code at the line the checker gives, yourself', '`node "<skill>/live/model.mjs" "<folder>/model.json"`',
    "`Step 2's re-read: {n} claims in {p} part(s): {w} wrong ({f} fixed), {c} can't check, {x} not read; {q} boxes asked for missing arrows: {m} with one or more missing ({g} arrows added); {minutes} min.`",
  ]) {
    const i = doc.indexOf(s, at);
    assert.ok(i >= 0, `no "${s}" after the part before it`);
    at = i + s.length;
  }
});
