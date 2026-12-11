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
  ['a proposed row without Planned', m => { delete edge(m, 'calc').changeDetail.rows[0].planned; }, 'edge calc: change detail: row 1 has no Planned text; a proposed element needs one'],
  ['a removed row without Today', m => { node(m, 'price_cache').changeDetail = { ...gone(), rows: [{ what: 'holds', planned: 'nothing' }] }; }, 'node price_cache: change detail: row 1 has no Today text; a removed element needs one'],
  ['a changed element with no Today steps', m => { cart(m).steps.today = []; }, 'node cart_svc: change detail: no Today steps; a changed element needs one'],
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
const STEPS = 'node cart_svc: change detail: steps must hold a Today list and a Planned list of steps with text';
const OPEN = 'node cart_svc: change detail: open lines must be a list of text';
const bothLevels = [
  ['a detail that is null', m => { node(m, 'cart_svc').changeDetail = null; }, OBJECT],
  ['a detail that is a list', m => { node(m, 'cart_svc').changeDetail = [full()]; }, OBJECT],
  ['a detail that is text', m => { node(m, 'cart_svc').changeDetail = 'The cart must show tax.'; }, OBJECT],
  ['a detail without a why', m => { delete cart(m).why; }, WHY],
  ['a blank why', m => { cart(m).why = ' \n\t'; }, WHY],
  ['a detail without rows', m => { delete cart(m).rows; }, ROWS],
  ['an empty list of rows', m => { cart(m).rows = []; }, ROWS],
  ['a row that is null', m => { cart(m).rows[1] = null; }, ROWS],
  ['a row without a what', m => { delete cart(m).rows[1].what; }, ROWS],
  ['a blank what', m => { cart(m).rows[0].what = '  '; }, ROWS],
  ['a blank Today text', m => { cart(m).rows[1].today = '  '; }, TODAY],
  ['a Today text that is null', m => { cart(m).rows[1].today = null; }, TODAY],
  ['steps that are null', m => { cart(m).steps = null; }, STEPS],
  ['steps without a Today list', m => { delete cart(m).steps.today; }, STEPS],
  ['a step that is null', m => { cart(m).steps.today[0] = null; }, STEPS],
  ['a step without text', m => { delete cart(m).steps.planned[0].text; }, STEPS],
  ['a blank step text', m => { cart(m).steps.today[1].text = '   '; }, STEPS],
  ['open lines that are not a list', m => { cart(m).open = 'Who owns the tax rules?'; }, OPEN],
  ['an open line that is not text', m => { cart(m).open = [{ text: 'Who owns the tax rules?' }]; }, OPEN],
  ['a blank open line', m => { cart(m).open = ['Who owns the tax rules?', ' ']; }, OPEN],
];
for (const [name, change, line] of bothLevels) test(`both levels refuse ${name}`, () => {
  assert.deepEqual(faults(change), [line]);
  assert.deepEqual(faults(change, STRICT), [line]);
});

const VARIANTS = () => [{ id: 'per_cart', label: 'one call' }, { id: 'per_item', label: 'call per item' }];
// The map lists two variants and row 2 of cart_svc differs between them; row 1 stays the same in both.
const split = m => {
  m.variants = VARIANTS();
  const r = cart(m).rows[1];
  delete r.planned;
  r.plannedByVariant = { per_cart: 'the tax calculator once per cart', per_item: 'the tax calculator once per item' };
};
const byVariant = m => cart(m).rows[1].plannedByVariant;
const and = (...changes) => m => changes.forEach(change => change(m));

test('a Planned per variant passes both levels on a changed box and a proposed arrow, in place of a Planned text', () => {
  const change = and(split, m => {
    const r = edge(m, 'calc').changeDetail.rows[0];
    delete r.planned;
    r.plannedByVariant = { per_cart: 'CalculateTax(products) once per cart', per_item: 'CalculateTax(product) once per item' };
  });
  assert.deepEqual(faults(change), []);
  assert.deepEqual(faults(change, STRICT), []);
});

const variantStrict = [
  ['3 variants', m => { m.variants.push({ id: 'per_order', label: 'per order' }); byVariant(m).per_order = 'the tax calculator once per order'; }, '3 variants; at most 2'],
  ['1 variant', m => { m.variants.pop(); delete byVariant(m).per_item; }, '1 variant; at least 2'],
  ['a Planned per variant on a map that lists no variants', m => { delete m.variants; }, `${P}: row 2 has a Planned per variant, but the map lists no variants`],
  ['a row with both a Planned text and a Planned per variant', m => { cart(m).rows[1].planned = 'the tax calculator'; }, `${P}: row 2 has both a Planned text and a Planned per variant; keep one`],
  ['a Planned per variant that leaves a variant out', m => { delete byVariant(m).per_item; }, `${P}: row 2 has no Planned text for variant per_item`],
  ['a Planned per variant for a variant the map does not list', m => { byVariant(m).per_order = 'once per order'; }, `${P}: row 2 Planned names variant per_order, which the map does not list`],
  ['the same Planned text for every variant', m => { byVariant(m).per_item = byVariant(m).per_cart; }, `${P}: row 2 has the same Planned text for every variant; write it once as Planned`],
];
for (const [name, change, line] of variantStrict) test(`strict refuses ${name}; the read level accepts it`, () => {
  assert.deepEqual(faults(and(split, change), STRICT), [line]);
  assert.deepEqual(faults(and(split, change)), []);
});

const variantCaps = [
  ['the words of a variant label', 3, (m, n) => { m.variants[0].label = words(n); }, n => `variant per_cart: label is ${n} words; at most 3`],
  ['the words of a Planned text for one variant', 12, (m, n) => { byVariant(m).per_item = words(n); }, n => `${P}: row 2 Planned for per_item is ${n} words; at most 12`],
];
for (const [part, cap, set, line] of variantCaps) test(`strict accepts ${part} at the cap of ${cap} and refuses one more; the read level accepts it`, () => {
  assert.deepEqual(faults(and(split, m => set(m, cap)), STRICT), []);
  assert.deepEqual(faults(and(split, m => set(m, cap + 1)), STRICT), [line(cap + 1)]);
  assert.deepEqual(faults(and(split, m => set(m, cap + 1))), []);
});

const PER_VARIANT = `${P}: row 2 Planned per variant must be an object of texts`;
const VARIANT_LIST = 'variants must be a list of {id, label}';
const variantBoth = [
  ['a Planned per variant that is null', m => { cart(m).rows[1].plannedByVariant = null; }, PER_VARIANT],
  ['a Planned per variant that is a list', m => { cart(m).rows[1].plannedByVariant = ['once per cart', 'once per item']; }, PER_VARIANT],
  ['a Planned per variant that is text', m => { cart(m).rows[1].plannedByVariant = 'once per cart'; }, PER_VARIANT],
  ['a blank Planned text for one variant', m => { byVariant(m).per_item = '  '; }, PER_VARIANT],
  ['variants that are not a list', m => { m.variants = { per_cart: 'one call' }; }, VARIANT_LIST],
  ['a variant without a label', m => { delete m.variants[1].label; }, VARIANT_LIST],
  ['two variants with one id', m => { m.variants[1].id = 'per_cart'; }, 'invalid or duplicate variant id: per_cart'],
];
for (const [name, change, line] of variantBoth) test(`both levels refuse ${name}`, () => {
  assert.deepEqual(faults(and(split, change)), [line]);
  assert.deepEqual(faults(and(split, change), STRICT), [line]);
});

test('a variant named like a property every object has still needs its Planned text', () => {
  const change = and(split, m => { m.variants[1].id = 'constructor'; delete byVariant(m).per_item; });
  assert.deepEqual(faults(change, STRICT), [`${P}: row 2 has no Planned text for variant constructor`]);
});

test('both levels accept an empty list of open lines', () => {
  const change = m => { cart(m).open = []; };
  assert.deepEqual(faults(change, STRICT), []);
  assert.deepEqual(faults(change), []);
});

const caps = [
  ['the words of the why', 25, (d, n) => { d.why = words(n); }, n => `${P}: why is ${n} words; at most 25`],
  ['the words of a Today text', 12, (d, n) => { d.rows[0].today = words(n); }, n => `${P}: row 1 Today is ${n} words; at most 12`],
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
  assert.deepEqual(m.variants.map(v => count(v.label)), [3, 3]);
  const perVariant = m.nodes.find(n => n.id === 'orders').changeDetail.rows[0];
  assert.equal(perVariant.planned, undefined);
  assert.deepEqual(Object.keys(perVariant.plannedByVariant), m.variants.map(v => v.id));
  assert.deepEqual(Object.values(perVariant.plannedByVariant).map(count), [12, 12]);
  assert.ok(m.variants.some(v => v.label.includes('<b>')), 'no <b> in a variant label');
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
