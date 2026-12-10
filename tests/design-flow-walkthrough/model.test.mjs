import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import * as model from '../../skills/design-flow-walkthrough/live/model.mjs';

const script = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough/live/model.mjs');
const capsFile = path.join(import.meta.dirname, 'fixtures/caps/model.json');
const STRICT = { strict: true };
const P = 'node cart_svc: change detail';

const words = n => Array(n).fill('tax').join(' ');
const count = t => t.trim().split(/\s+/).length;
const list = (n, item) => Array.from({ length: n }, item);
const row = () => ({ what: 'returns', today: 'prices only', planned: 'prices and tax' });
const step = () => ({ text: 'load cart rows' });
const full = () => ({ why: 'The cart must show tax per item.', rows: [row()] });
const gone = () => ({ why: 'Prices are read from the product rows.', rows: [{ what: 'holds', today: 'a copy of each price' }] });

function base() {
  return {
    title: 'Cart tax', subtitle: 'Made-up.', revision: 1, acknowledgedFeedback: [],
    nodes: [
      { id: 'app', label: 'Mobile app', level: 'actor', status: 'existing', description: 'Opens the cart.', x: 30, y: 230 },
      { id: 'cart_svc', label: 'CartService', level: 'service', status: 'changed', description: 'Loads the cart.', x: 280, y: 230, changeDetail: {
        why: 'The cart must show tax per item; today it returns prices only, so the app cannot show tax.',
        rows: [
          { what: 'returns', today: 'cart items with prices', planned: 'cart items, each with its tax' },
          { what: 'calls', today: 'nothing outside Orders', planned: 'product rows, then the tax calculator' },
        ],
        steps: {
          today: [{ text: 'load cart rows' }, { text: 'return cart' }],
          planned: [{ text: 'load cart rows' }, { text: 'calculate tax', mark: 'new' }, { text: 'return cart with tax', mark: 'changed' }],
        },
        open: ['The design does not say who owns the tax rules after launch.'],
      } },
      { id: 'product_db', label: 'products DB', level: 'datastore', status: 'existing', description: 'Product storage.', x: 620, y: 90 },
      { id: 'tax', label: 'TaxService', level: 'service', status: 'uncertain', description: 'Would own the tax maths.', x: 600, y: 440 },
      { id: 'price_cache', label: 'Price cache', level: 'datastore', status: 'removed', description: 'A copy of product prices.', x: 280, y: 440 },
    ],
    edges: [
      { id: 'open', from: 'app', to: 'cart_svc', kind: 'http', status: 'existing', label: 'GET /cart' },
      { id: 'calc', from: 'cart_svc', to: 'tax', kind: 'grpc', status: 'proposed', label: 'CalculateTax(products)', changeDetail: {
        why: 'Tax maths gets one owner instead of living inside CartService.',
        rows: [{ what: 'call', planned: 'CalculateTax(products), tax per product back' }],
      } },
      { id: 'read_prices', from: 'cart_svc', to: 'price_cache', kind: 'db', status: 'removed', label: 'read prices' },
    ],
    flows: [{ id: 'main', title: 'Open the cart', description: 'One cart.', steps: [
      { id: 's1', edge: 'open', title: 'App asks for the cart', text: 'The app calls the endpoint.' },
      { id: 's2', edge: 'calc', title: 'Calculate tax', text: 'The service asks the tax calculator.' },
    ] }],
  };
}

const node = (m, id) => m.nodes.find(n => n.id === id);
const edge = (m, id) => m.edges.find(e => e.id === id);
const cart = m => node(m, 'cart_svc').changeDetail;

function faults(change, opts) {
  const m = base();
  change(m);
  try { model.validate(m, opts); } catch (e) { return e.message.split('\n'); }
  return [];
}

test('the base model passes both levels', () => {
  assert.deepEqual(faults(() => {}), []);
  assert.deepEqual(faults(() => {}, { strict: false }), []);
  assert.deepEqual(faults(() => {}, STRICT), []);
});

const strictOnly = [
  ['a changed box without a detail', m => { delete node(m, 'cart_svc').changeDetail; }, 'node cart_svc: a changed element needs change detail (a why and 1 to 4 rows)'],
  ['a proposed arrow without a detail', m => { delete edge(m, 'calc').changeDetail; }, 'edge calc: a proposed element needs change detail (a why and 1 to 4 rows)'],
  ['a detail on an existing box', m => { node(m, 'product_db').changeDetail = full(); }, 'node product_db: change detail is not allowed on an existing element'],
  ['a detail on an uncertain box', m => { node(m, 'tax').changeDetail = full(); }, 'node tax: change detail is not allowed on an uncertain element'],
  ['a why of 31 words', m => { cart(m).why = words(31); }, 'node cart_svc: change detail: why is 31 words; at most 25'],
  ['5 rows', m => { cart(m).rows = list(5, row); }, 'node cart_svc: change detail: 5 rows; at most 4'],
  ['a changed row without Today', m => { delete cart(m).rows[1].today; }, 'node cart_svc: change detail: row 2 has no Today text; a changed element needs one'],
  ['a Planned text of 14 words', m => { cart(m).rows[0].planned = words(14); }, 'node cart_svc: change detail: row 1 Planned is 14 words; at most 12'],
  ['6 Planned steps', m => { cart(m).steps.planned = list(6, step); }, 'node cart_svc: change detail: 6 Planned steps; at most 5'],
  ['3 open lines', m => { cart(m).open = list(3, () => 'Who owns the tax rules?'); }, 'node cart_svc: change detail: 3 open lines; at most 2'],
  ['a what of 4 words', m => { cart(m).rows[0].what = words(4); }, 'node cart_svc: change detail: row 1 what is 4 words; at most 3'],
  ['a Planned step of 9 words', m => { cart(m).steps.planned[1].text = words(9); }, 'node cart_svc: change detail: Planned step 2 is 9 words; at most 8'],
  ['an open line of 16 words', m => { cart(m).open[0] = words(16); }, 'node cart_svc: change detail: open line 1 is 16 words; at most 15'],
  ['a changed row without Planned', m => { delete cart(m).rows[1].planned; }, 'node cart_svc: change detail: row 2 has no Planned text; a changed element needs one'],
  ['a Planned step marked gone', m => { cart(m).steps.planned[1].mark = 'gone'; }, 'node cart_svc: change detail: Planned step 2 mark must be new or changed'],
  ['a Today step marked new', m => { cart(m).steps.today[0].mark = 'new'; }, 'node cart_svc: change detail: Today step 1 mark must be gone'],
  ['a changed arrow without a detail', m => { edge(m, 'open').status = 'changed'; }, 'edge open: a changed element needs change detail (a why and 1 to 4 rows)'],
  ['a proposed box without a detail', m => { node(m, 'app').status = 'proposed'; }, 'node app: a proposed element needs change detail (a why and 1 to 4 rows)'],
  ['a detail on an existing arrow', m => { edge(m, 'open').changeDetail = full(); }, 'edge open: change detail is not allowed on an existing element'],
  ['a detail on an uncertain arrow', m => { Object.assign(edge(m, 'open'), { status: 'uncertain', changeDetail: full() }); }, 'edge open: change detail is not allowed on an uncertain element'],
  ['a proposed row without Planned', m => { delete edge(m, 'calc').changeDetail.rows[0].planned; }, 'edge calc: change detail: row 1 has no Planned text; a proposed element needs one'],
  ['a removed row without Today', m => { node(m, 'price_cache').changeDetail = { ...gone(), rows: [{ what: 'holds', planned: 'nothing' }] }; }, 'node price_cache: change detail: row 1 has no Today text; a removed element needs one'],
  ['a changed element with no Today steps', m => { cart(m).steps.today = []; }, 'node cart_svc: change detail: no Today steps; a changed element needs one'],
  ['a changed element with no Planned steps', m => { cart(m).steps.planned = []; }, 'node cart_svc: change detail: no Planned steps; a changed element needs one'],
  ['a proposed element with no Planned steps', m => { edge(m, 'calc').changeDetail.steps = { today: [], planned: [] }; }, 'edge calc: change detail: no Planned steps; a proposed element needs one'],
  ['a removed element with no Today steps', m => { node(m, 'price_cache').changeDetail = { ...gone(), steps: { today: [], planned: [] } }; }, 'node price_cache: change detail: no Today steps; a removed element needs one'],
  ['a detail over a cap on an existing box', m => { node(m, 'product_db').changeDetail = { ...full(), why: words(31) }; }, 'node product_db: change detail is not allowed on an existing element'],
  ['a cap broken on a removed element', m => { node(m, 'price_cache').changeDetail = { ...gone(), why: words(26) }; }, 'node price_cache: change detail: why is 26 words; at most 25'],
];
for (const [name, change, line] of strictOnly) test(`strict refuses ${name}; the read level accepts it`, () => {
  assert.deepEqual(faults(change, STRICT), [line]);
  assert.deepEqual(faults(change), []);
});

const OBJECT = 'node cart_svc: change detail must be an object with a why and rows';
const WHY = 'node cart_svc: change detail: why is required';
const ROWS = 'node cart_svc: change detail: rows must be a non-empty list of rows, each with a what';
const TODAY = 'node cart_svc: change detail: row 2 Today must be text';
const PLANNED = 'node cart_svc: change detail: row 1 Planned must be text';
const STEPS = 'node cart_svc: change detail: steps must hold a Today list and a Planned list of steps with text';
const OPEN = 'node cart_svc: change detail: open lines must be a list of text';
const bothLevels = [
  ['a detail that is null', m => { node(m, 'cart_svc').changeDetail = null; }, OBJECT],
  ['a detail that is a list', m => { node(m, 'cart_svc').changeDetail = [full()]; }, OBJECT],
  ['a detail that is text', m => { node(m, 'cart_svc').changeDetail = 'The cart must show tax.'; }, OBJECT],
  ['a detail without a why', m => { delete cart(m).why; }, WHY],
  ['an empty why', m => { cart(m).why = ''; }, WHY],
  ['a blank why', m => { cart(m).why = ' \n\t'; }, WHY],
  ['a why that is not text', m => { cart(m).why = 25; }, WHY],
  ['a detail without rows', m => { delete cart(m).rows; }, ROWS],
  ['an empty list of rows', m => { cart(m).rows = []; }, ROWS],
  ['rows that are not a list', m => { cart(m).rows = row(); }, ROWS],
  ['a row that is text', m => { cart(m).rows[1] = 'calls'; }, ROWS],
  ['a row that is null', m => { cart(m).rows[1] = null; }, ROWS],
  ['a row without a what', m => { delete cart(m).rows[1].what; }, ROWS],
  ['an empty what', m => { cart(m).rows[0].what = ''; }, ROWS],
  ['a blank what', m => { cart(m).rows[0].what = '  '; }, ROWS],
  ['an empty Today text', m => { cart(m).rows[1].today = ''; }, TODAY],
  ['a blank Today text', m => { cart(m).rows[1].today = '  '; }, TODAY],
  ['a Today text that is null', m => { cart(m).rows[1].today = null; }, TODAY],
  ['an empty Planned text', m => { cart(m).rows[0].planned = ''; }, PLANNED],
  ['a blank Planned text', m => { cart(m).rows[0].planned = ' '; }, PLANNED],
  ['a Planned text that is a number', m => { cart(m).rows[0].planned = 12; }, PLANNED],
  ['steps that are a list', m => { cart(m).steps = [step()]; }, STEPS],
  ['steps without a Today list', m => { delete cart(m).steps.today; }, STEPS],
  ['steps without a Planned list', m => { delete cart(m).steps.planned; }, STEPS],
  ['Today steps that are not a list', m => { cart(m).steps.today = 'load cart rows'; }, STEPS],
  ['a step that is text', m => { cart(m).steps.today[0] = 'load cart rows'; }, STEPS],
  ['a step without text', m => { delete cart(m).steps.planned[0].text; }, STEPS],
  ['an empty step text', m => { cart(m).steps.planned[0].text = ''; }, STEPS],
  ['a blank step text', m => { cart(m).steps.today[1].text = '   '; }, STEPS],
  ['open lines that are not a list', m => { cart(m).open = 'Who owns the tax rules?'; }, OPEN],
  ['an open line that is not text', m => { cart(m).open = [{ text: 'Who owns the tax rules?' }]; }, OPEN],
  ['an empty open line', m => { cart(m).open = ['']; }, OPEN],
  ['a blank open line', m => { cart(m).open = ['Who owns the tax rules?', ' ']; }, OPEN],
  ['an arrow\'s detail without a why', m => { delete edge(m, 'calc').changeDetail.why; }, 'edge calc: change detail: why is required'],
];
for (const [name, change, line] of bothLevels) test(`both levels refuse ${name}`, () => {
  assert.deepEqual(faults(change), [line]);
  assert.deepEqual(faults(change, STRICT), [line]);
});

test('the read level refuses a malformed detail on an existing element', () => {
  assert.deepEqual(faults(m => { node(m, 'product_db').changeDetail = { rows: [row()] }; }), ['node product_db: change detail: why is required']);
});

const strictAccepts = [
  ['removed elements without a detail and a proposed row without Today', () => {}],
  ['a removed box whose row has no Planned', m => { node(m, 'price_cache').changeDetail = gone(); }],
  ['a removed arrow whose row has both texts', m => { edge(m, 'read_prices').changeDetail = full(); }],
  ['a proposed arrow with a Today text and Planned steps only', m => { Object.assign(edge(m, 'calc').changeDetail, { rows: [row()], steps: { today: [], planned: [{ text: 'calculate tax', mark: 'new' }] } }); }],
  ['a removed box with Today steps only', m => { node(m, 'price_cache').changeDetail = { ...gone(), steps: { today: [{ text: 'read prices', mark: 'gone' }], planned: [] } }; }],
  ['a detail of a why and one row', m => { node(m, 'cart_svc').changeDetail = full(); }],
  ['an empty list of open lines', m => { cart(m).open = []; }],
];
for (const [name, change] of strictAccepts) test(`both levels accept ${name}`, () => {
  assert.deepEqual(faults(change, STRICT), []);
  assert.deepEqual(faults(change), []);
});

test('strict refuses a changed row without either text with both lines', () => {
  assert.deepEqual(faults(m => { cart(m).rows[1] = { what: 'calls' }; }, STRICT).sort(), [
    'node cart_svc: change detail: row 2 has no Planned text; a changed element needs one',
    'node cart_svc: change detail: row 2 has no Today text; a changed element needs one',
  ]);
});

const caps = [
  ['the words of the why', 25, (d, n) => { d.why = words(n); }, n => `${P}: why is ${n} words; at most 25`],
  ['the rows', 4, (d, n) => { d.rows = list(n, row); }, n => `${P}: ${n} rows; at most 4`],
  ['the words of a what', 3, (d, n) => { d.rows[1].what = words(n); }, n => `${P}: row 2 what is ${n} words; at most 3`],
  ['the words of a Today text', 12, (d, n) => { d.rows[0].today = words(n); }, n => `${P}: row 1 Today is ${n} words; at most 12`],
  ['the words of a Planned text', 12, (d, n) => { d.rows[1].planned = words(n); }, n => `${P}: row 2 Planned is ${n} words; at most 12`],
  ['the Today steps', 5, (d, n) => { d.steps.today = list(n, step); }, n => `${P}: ${n} Today steps; at most 5`],
  ['the Planned steps', 5, (d, n) => { d.steps.planned = list(n, step); }, n => `${P}: ${n} Planned steps; at most 5`],
  ['the words of a Today step', 8, (d, n) => { d.steps.today[1].text = words(n); }, n => `${P}: Today step 2 is ${n} words; at most 8`],
  ['the words of a Planned step', 8, (d, n) => { d.steps.planned[2].text = words(n); }, n => `${P}: Planned step 3 is ${n} words; at most 8`],
  ['the open lines', 2, (d, n) => { d.open = list(n, () => 'Who owns the tax rules?'); }, n => `${P}: ${n} open lines; at most 2`],
  ['the words of an open line', 15, (d, n) => { d.open[0] = words(n); }, n => `${P}: open line 1 is ${n} words; at most 15`],
];
for (const [part, cap, set, line] of caps) test(`strict accepts ${part} at the cap of ${cap} and refuses one more`, () => {
  assert.deepEqual(faults(m => set(cart(m), cap), STRICT), []);
  assert.deepEqual(faults(m => set(cart(m), cap + 1), STRICT), [line(cap + 1)]);
});

test('words are what any white space separates', () => {
  for (const gap of ['  ', '\n', ' \t ', String.fromCharCode(0x2028)]) {
    const why = n => m => { cart(m).why = ` ${list(n, () => 'tax').join(gap)} `; };
    assert.deepEqual(faults(why(25), STRICT), []);
    assert.deepEqual(faults(why(26), STRICT), [`${P}: why is 26 words; at most 25`]);
  }
});

test('several faults come out together, one per line', () => {
  const change = m => {
    m.title = '';
    cart(m).why = words(31);
    delete cart(m).rows[1].today;
    cart(m).open = 'Who owns the tax rules?';
    node(m, 'product_db').changeDetail = full();
    delete edge(m, 'calc').changeDetail;
  };
  const shape = ['title, subtitle and a positive integer revision are required', 'node cart_svc: change detail: open lines must be a list of text'];
  const all = [
    ...shape,
    'node cart_svc: change detail: why is 31 words; at most 25',
    'node cart_svc: change detail: row 2 has no Today text; a changed element needs one',
    'node product_db: change detail is not allowed on an existing element',
    'edge calc: a proposed element needs change detail (a why and 1 to 4 rows)',
  ];
  assert.deepEqual(faults(change, STRICT).sort(), all.sort());
  assert.deepEqual(faults(change).sort(), shape.sort());
});

test('missingDetail names the changed and proposed elements without a detail, boxes first', () => {
  const m = base();
  assert.deepEqual(model.missingDetail(m), []);
  delete node(m, 'cart_svc').changeDetail;
  node(m, 'tax').status = 'proposed';
  edge(m, 'open').status = 'changed';
  delete edge(m, 'calc').changeDetail;
  assert.deepEqual(model.missingDetail(m), ['node cart_svc', 'node tax', 'edge open', 'edge calc']);
});

function check(t, m) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'model-check-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'model.json');
  fs.writeFileSync(file, JSON.stringify(m));
  return { file, ...spawnSync(process.execPath, [script, file], { encoding: 'utf8' }) };
}

test('the command line check prints valid for the caps fixture', () => {
  const r = spawnSync(process.execPath, [script, capsFile], { encoding: 'utf8' });
  assert.equal(r.stderr, '');
  assert.equal(r.stdout, 'valid\n');
  assert.equal(r.status, 0);
});

test('the command line check is strict where snapshot is not, and ends with the pointer line', t => {
  const m = base();
  delete node(m, 'cart_svc').changeDetail;
  const r = check(t, m);
  assert.equal(r.stderr, 'node cart_svc: a changed element needs change detail (a why and 1 to 4 rows)\nSee references/model.md, changeDetail.\n');
  assert.equal(r.stdout, '');
  assert.equal(r.status, 1);
  assert.equal(model.snapshot(r.file).model.title, 'Cart tax');
});

test('the command line check gives no pointer line when no fault is about change detail', t => {
  const m = base();
  m.title = '';
  const r = check(t, m);
  assert.equal(r.stderr, 'title, subtitle and a positive integer revision are required\n');
  assert.equal(r.stdout, '');
  assert.equal(r.status, 1);
});

test('the caps fixture passes the strict level, sits at every cap, and has a flagged group and steps with an empty side', () => {
  const m = JSON.parse(fs.readFileSync(capsFile, 'utf8'));
  model.validate(m, STRICT);
  const d = m.nodes.find(n => n.id === 'cart_svc').changeDetail;
  assert.equal(count(d.why), 25);
  assert.equal(d.rows.length, 4);
  assert.equal(Math.max(...d.rows.map(r => count(r.what))), 3);
  assert.deepEqual(d.rows.flatMap(r => [count(r.today), count(r.planned)]), Array(8).fill(12));
  assert.deepEqual(d.steps.today.map(s => count(s.text)), Array(5).fill(8));
  assert.deepEqual(d.steps.planned.map(s => count(s.text)), Array(5).fill(8));
  assert.deepEqual(d.steps.today.map(s => s.mark).filter(Boolean), ['gone']);
  assert.deepEqual([...new Set(d.steps.planned.map(s => s.mark).filter(Boolean))].sort(), ['changed', 'new']);
  assert.deepEqual(d.open.map(count), [15, 15]);
  const texts = [d.why, ...d.rows.flatMap(r => [r.what, r.today, r.planned]), ...d.steps.today.map(s => s.text), ...d.steps.planned.map(s => s.text), ...d.open].join('\n');
  for (const part of ['<b>', '</script><script>', '<!--', '$&', String.fromCharCode(0x2028)]) assert.ok(texts.includes(part), `no ${JSON.stringify(part)} in the texts`);
  const proposed = m.edges.filter(e => e.status === 'proposed'), removed = m.nodes.filter(n => n.status === 'removed');
  assert.deepEqual(proposed.map(e => e.changeDetail.rows.map(r => r.today)), [[undefined]]);
  assert.deepEqual(removed.map(n => n.changeDetail.rows.map(r => r.planned)), [[undefined]]);
  assert.deepEqual(m.nodes.filter(n => n.status === 'uncertain').map(n => n.source !== undefined).sort(), [false, true]);
  const sources = [...m.nodes, ...m.edges].map(x => x.source).filter(Boolean);
  assert.ok(sources.length > 0 && sources.every(s => s.startsWith('https://example.com/')));
  const arrows = new Set(m.flows.flatMap(f => f.steps.map(s => s.edge)));
  assert.ok(m.edges.every(e => arrows.has(e.id)));
  const groups = m.nodes.filter(n => m.nodes.some(k => k.parent === n.id));
  assert.deepEqual(groups.map(n => [n.status, n.changeDetail !== undefined]), [['changed', true]]);
  const steps = id => [...m.nodes, ...m.edges].find(x => x.id === id).changeDetail.steps;
  assert.deepEqual([steps('calc').today.length, steps('price_cache').planned.length], [0, 0]);
  assert.ok(steps('calc').planned.length > 0 && steps('price_cache').today.length > 0, 'a small flow with one empty side has no steps on the other');
});
