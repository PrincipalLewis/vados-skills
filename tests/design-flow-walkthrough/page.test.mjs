import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { snapshotPage } from '../../skills/design-flow-walkthrough/live/page.mjs';

const caps = path.join(import.meta.dirname, 'fixtures/caps/model.json');
const html = fs.readFileSync(path.join(import.meta.dirname, '../../skills/design-flow-walkthrough/live/graph.html'), 'utf8');
const code = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
// Every key of CHG_TEXT as the page nests them, so a key added or dropped later fails the case that takes the whole.
const WORDINGS = {
  intro: 'Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned.',
  faulty: 'The model file has faults; showing the last loaded version.',
  why: 'Why', today: 'Today', planned: 'Planned', open: 'Open', notThere: 'Not there', gone: 'Gone',
  marks: { new: 'new', changed: 'changed', gone: 'gone' },
  rows: 'Rows', flow: 'Small flow', sentences: 'Sentences', close: 'Close',
  noSteps: 'No inner steps for this element.', todayNone: 'Today: not there.', plannedNone: 'Planned: gone.',
  toPlanned: 'Today → Planned', link: 'Today → Planned ▸', notWritten: 'Change detail was not written for this map.',
};

// Evaluated alone in an empty context, so the literal can hold plain values only.
function chgText() {
  const literal = /const CHG_TEXT=(\{[\s\S]*?\});\n/.exec(code);
  assert.ok(literal, 'the page has no CHG_TEXT literal');
  return vm.runInNewContext(`(${literal[1]})`);
}

test('the page keeps its storage keys and the class of the flag', () => {
  for (const name of ['dfw-intro2-', 'dfw-intro-', 'dfw-chg-form', 'has-change']) assert.ok(html.includes(name), `${name} is not in the page`);
});

test('CHG_TEXT as a whole is the wordings written out here, with no key more and none less', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(chgText())), WORDINGS);
});

test('the pop-up is one dialog element after the map and the side panel, focusable but not a tab stop', () => {
  assert.equal(html.split('id="chg"').length - 1, 1, 'elements with id="chg"');
  const tag = /<\w+[^<>]*\sid="chg"[^<>]*>/.exec(html);
  assert.ok(tag, 'id="chg" is not on an element');
  assert.match(tag[0], /\srole="dialog"/);
  assert.match(tag[0], /\stabindex="-1"/);
  for (const before of ['id="viewport"', '</aside>']) assert.ok(tag.index > html.lastIndexOf(before), `the pop-up is not after ${before}`);
});

test('the pop-up gives its table the font of the card, and neither it nor its link shows in a flow picture', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.chg\s+table\s*\{\s*font\s*:\s*inherit\s*;?\s*\}/);
  assert.match(style, /\.image\s+\.chg\s*(?:,[^{}]*)?\{[^{}]*display\s*:\s*none/);
  assert.match(style, /\.image\s+\.chg-link\s*(?:,[^{}]*)?\{[^{}]*display\s*:\s*none/);
});

test('a step marked changed takes the changed colour in its style rule', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.chg-step\.m-changed\s*\{[^{}]*var\(--changed\)/);
});

test('the link of the head row is one button after the step line, with the wording of the link', () => {
  assert.equal(html.split('id="mini-chg"').length - 1, 1, 'elements with id="mini-chg"');
  const tag = /<button[^<>]*\sid="mini-chg"[^<>]*>([^<]*)<\/button>/.exec(html), step = html.indexOf('id="mini-step"');
  assert.ok(tag, 'id="mini-chg" is not on a button');
  assert.ok(step >= 0 && tag.index > step, 'the link is not after the step line');
  assert.equal(tag[1], WORDINGS.link);
});

test('the spacer of the head row goes when the step line shows, whatever stands between them', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.mini-step:not\(\[hidden\]\)\s*~\s*\.spacer/);
  assert.doesNotMatch(style, /\.mini-step:not\(\[hidden\]\)\s*\+\s*\.spacer/);
});

test('an open group lets the pointer through to the arrows inside it, its own parts do not', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.frame\s*\{[^{}]*pointer-events\s*:\s*none/);
  assert.match(style, /\.frame\s*>\s*\*\s*\{[^{}]*pointer-events\s*:\s*auto/);
});

test('the dots and numbers on an arrow leave the click to the arrow', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  for (const dot of ['step-dot', 'step-num', 'issue-dot']) {
    assert.match(style, new RegExp(`\\.${dot}(?![\\w-])[^{}]*\\{[^{}]*pointer-events\\s*:\\s*none`), `.${dot} takes the pointer`);
  }
});

// The text of one function of the script, up to the next one.
const fn = name => code.slice(code.indexOf(`function ${name}(`), code.indexOf('\nfunction ', code.indexOf(`function ${name}(`)));

test('the script names the dialog from the wording and marks the pressed and the disabled form', () => {
  for (const attr of ['aria-pressed', 'aria-disabled', 'aria-describedby', 'aria-label']) assert.ok(code.includes(attr), `${attr} is not in the script`);
  assert.match(fn('drawChange'), /'aria-label',\s*\w+\.toPlanned\s*\+\s*': '/);
});

test('the rows form sets the scope of its head cells and of the first cell of each row', () => {
  assert.match(fn('rowsForm'), /\.scope\s*=/);
  for (const scope of ['col', 'row']) assert.ok(fn('rowsForm').includes(`'${scope}'`), `no scope ${scope} in the rows form`);
});

test('Enter or Space on a box leaves focus on the redrawn box', () => {
  assert.match(code, /ev\.key==='Enter'\|\|ev\.key===' '\)\{[^\n]*?select\('node',id\);[^\n]*?\.focus\(\);return;\}/);
});

test('the pop-up takes focus from the keyboard, gives it back and lets Tab leave at its ends', () => {
  assert.match(fn('openChange'), /\.focus\(/, 'openChange() focuses nothing');
  assert.match(fn('closeChange'), /function closeChange\(focusBack\)\{[^\n]*\bfocusBack\b[^\n]*\.focus\(/, 'closeChange() does not use focusBack');
  assert.match(code, /\$\('chg'\)\.addEventListener\('keydown',[^\n]*'Tab'/, 'no Tab rule on the pop-up');
});

test('the page has no HTML sink and evaluates no text', () => {
  for (const sink of ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'document.write', 'eval(', 'new Function']) {
    assert.ok(!html.includes(sink), `${sink} is in the page`);
  }
});

test('the page is one file: no script, stylesheet, frame or picture from another file, no request but to /api/', () => {
  for (const [what, tag] of [
    ['a script with a src', /<script\b[^<>]*\ssrc\b/i],
    ['a stylesheet link', /<link\b[^<>]*\srel\s*=\s*["']?[^"'<>]*stylesheet/i],
    ['@import', /@import/i],
    ['an iframe', /<iframe\b/i],
    ['a picture that is not data:', /<img\b[^<>]*\ssrc\s*=(?!\s*["']?data:)/i],
  ]) assert.doesNotMatch(html, tag, `${what} is in the page`);
  for (const call of html.match(/\bfetch\([^,)]*/g) ?? []) assert.match(call, /^fetch\(\s*['"`]\/api\//, `${call} is not a request to /api/`);
});

test('the copy of caps has no raw </script or <!-- in the model it embeds, gives every string back, and the script of the page follows', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'page-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.copyFileSync(caps, path.join(dir, 'model.json'));
  const copy = snapshotPage(dir).html, start = copy.indexOf('window.__SNAPSHOT__='), end = copy.indexOf(';</script>', start);
  assert.ok(start >= 0 && end > start, 'the copy has no window.__SNAPSHOT__= script');
  const data = copy.slice(start, end), window = {};
  for (const raw of ['</script', '<!--']) assert.ok(!data.includes(raw), `${raw} is raw in the embedded model`);
  vm.runInNewContext(data, { window });
  assert.deepEqual(JSON.parse(JSON.stringify(window.__SNAPSHOT__.model)), JSON.parse(fs.readFileSync(caps, 'utf8')));
  const own = /^\s*<script>([\s\S]*)<\/script>/.exec(copy.slice(end + ';</script>'.length))?.[1];
  assert.ok(own === code, 'the script of the page does not follow the embedded model unchanged');
  assert.doesNotThrow(() => new vm.Script(own));
});

// A function of the page as its own source: the shortest text from its name that parses as one function.
function cut(name) {
  const start = code.indexOf(`function ${name}(`);
  assert.ok(start >= 0, `the page has no function ${name}`);
  for (let end = code.indexOf('}', start); end >= 0; end = code.indexOf('}', end + 1)) {
    const text = code.slice(start, end + 1);
    try { new vm.Script(`(${text})`); return text; } catch {}
  }
  return assert.fail(`function ${name} of the page does not end`);
}
// The function runs on its own: every other name it uses is a property of world, read and written there.
const alone = (name, world) => vm.runInContext(`${cut(name)};${name}`, vm.createContext(world));
// A value made in the other context, compared as plain data.
const plain = value => JSON.parse(JSON.stringify(value ?? null));

test('the Today view hides an uncertain element only when it cites no source', () => {
  const hide = /const HIDE=(\{.*?\});/.exec(code), rule = /const viewHides=(.+);\n/.exec(code);
  assert.ok(hide && rule, 'the page has no HIDE or no viewHides');
  const world = { HIDE: vm.runInNewContext(`(${hide[1]})`), view: 'today' }, hides = vm.runInNewContext(`(${rule[1]})`, world);
  const cited = { status: 'uncertain', source: 'https://example.com/cart/tax.ts' }, bare = { status: 'uncertain' };
  assert.equal(hides(cited), false, 'Today hides an uncertain element that cites a source');
  assert.equal(hides(bare), true, 'Today shows an uncertain element without a source');
  assert.equal(hides({ status: 'proposed', source: cited.source }), true, 'Today shows a proposed element');
  for (const view of ['planned', 'compare']) {
    world.view = view;
    for (const x of [cited, bare]) assert.equal(hides(x), false, `${view} hides an uncertain element`);
  }
  world.view = 'planned';
  assert.equal(hides({ status: 'removed' }), true, 'Planned shows a removed element');
});

test('only a changed, proposed or removed element gives its detail, and none does in a flow picture', () => {
  const detail = { why: 'w', rows: [{ what: 'a', planned: 'b' }] };
  const items = Object.fromEntries(['changed', 'proposed', 'removed', 'existing', 'uncertain'].map(status => [status, { status, changeDetail: detail }]));
  items.bare = { status: 'changed' };
  const world = { IMAGE: false, nodeById: id => items[id], edgeById: id => items[id] }, detailOf = alone('detailOf', world);
  for (const type of ['node', 'edge']) {
    for (const id of ['changed', 'proposed', 'removed']) assert.equal(detailOf(type, id), detail, `${type} ${id}`);
    for (const id of ['existing', 'uncertain', 'bare', 'unknown']) assert.equal(detailOf(type, id), undefined, `${type} ${id}`);
  }
  world.IMAGE = true;
  assert.equal(detailOf('node', 'changed'), undefined, 'a flow picture gives a detail');
});

test('the pop-up names a box by its label and an arrow by its two ends and its label', () => {
  const nodes = { api: { label: 'Cart API' }, svc: { label: 'CartService' } };
  const name = alone('changeName', { nodeById: id => nodes[id] });
  assert.equal(name('node', { label: 'CartService' }), 'CartService');
  assert.equal(name('edge', { from: 'api', to: 'svc', label: 'getCart(user)' }), 'Cart API → CartService: getCart(user)');
  assert.equal(name('edge', { from: 'api', to: 'svc' }), 'Cart API → CartService', 'an arrow without a label');
});

// A stand-in for an element: it keeps its text and what was appended to it.
const el = (tag, text, cls) => ({ tag, text: text ?? '', cls, kids: [], append(...kids) { this.kids.push(...kids); } });
const said = node => node.text + (node.kids ?? []).map(said).join('');

const VARIANTS = [{ id: 'per_cart', label: 'one call' }, { id: 'per_item', label: 'call per item' }];
const cols = variants => alone('variantCols', { model: { variants } });
const shared = { what: 'returns', today: 'prices only', planned: 'prices and tax' };
const split = { what: 'calls', today: 'nothing', plannedByVariant: { per_item: 'once per item', per_cart: 'once per cart' } };

test('a detail has variant columns only when a row has a Planned per variant: the listed variants first, then any other by its id', () => {
  assert.deepEqual(plain(cols(VARIANTS)({ rows: [shared] })), []);
  assert.deepEqual(plain(cols(VARIANTS)({ rows: [shared, split] })), VARIANTS);
  assert.deepEqual(plain(cols(undefined)({ rows: [split] })), [{ id: 'per_item', label: 'per_item' }, { id: 'per_cart', label: 'per_cart' }]);
  assert.deepEqual(plain(cols([VARIANTS[0]])({ rows: [split] })), [VARIANTS[0], { id: 'per_item', label: 'per_item' }]);
});

// A stand-in for a table part: el, plus the style the rows form sets on a Planned cell.
const part = (tag, text, cls) => ({ ...el(tag, text, cls), style: {} });
const rowsOf = t => t.kids.flatMap(section => section.kids.map(tr => tr.kids.map(c => [said(c), c.colSpan ?? 1, c.rowSpan ?? 1])));

test('the rows form gives each variant a Planned column, and a row the variants share spans them', () => {
  const t = alone('rowsForm', { CHG_TEXT: chgText(), el: part, variantCols: cols(VARIANTS) })({ rows: [shared, split, { what: 'holds', today: 'a copy', plannedByVariant: { per_cart: 'nothing' } }] }, 'changed');
  assert.deepEqual(rowsOf(t), [
    [['', 1, 2], ['Today', 1, 2], ['Planned', 2, 1]],
    [['one call', 1, 1], ['call per item', 1, 1]],
    [['returns', 1, 1], ['prices only', 1, 1], ['prices and tax', 2, 1]],
    [['calls', 1, 1], ['nothing', 1, 1], ['once per cart', 1, 1], ['once per item', 1, 1]],
    [['holds', 1, 1], ['a copy', 1, 1], ['nothing', 1, 1], ['Gone', 1, 1]],
  ]);
  const [head, body] = t.kids;
  assert.deepEqual([head.kids[0].kids[2].scope, ...head.kids[1].kids.map(c => c.scope)], ['colgroup', 'col', 'col']);
  assert.deepEqual(body.kids.flatMap(tr => tr.kids.slice(2).map(c => c.style.borderLeftColor)), Array(5).fill('var(--changed)'));
});

test('the rows form of a detail without a Planned per variant keeps one Planned column, on a map that lists variants too', () => {
  const t = alone('rowsForm', { CHG_TEXT: chgText(), el: part, variantCols: cols(VARIANTS) })({ rows: [shared, { what: 'holds', today: 'a copy', plannedByVariant: {} }] }, 'changed');
  assert.deepEqual(rowsOf(t), [[['', 1, 1], ['Today', 1, 1], ['Planned', 1, 1]], [['returns', 1, 1], ['prices only', 1, 1], ['prices and tax', 1, 1]], [['holds', 1, 1], ['a copy', 1, 1], ['Gone', 1, 1]]]);
});

test('the pop-up is wider for a detail with a Planned per variant', () => {
  const width = d => alone('chgWidth', { chg: { type: 'node', id: 'a' }, detailOf: () => d, variantCols: cols(VARIANTS) })();
  assert.equal(width({ rows: [shared] }), 430);
  assert.equal(width({ rows: [shared, split] }), 560);
  assert.equal(width(undefined), 430, 'an element that has no detail any more');
  assert.match(fn('placeChange'), /Math\.min\(chgWidth\(\),/);
});

test('the sentences form gives one Planned sentence a variant, with the rows the variants share', () => {
  const form = alone('sentencesForm', { CHG_TEXT: chgText(), el, document: { createTextNode: text => ({ text }) }, variantCols: cols(VARIANTS) });
  assert.deepEqual(form({ rows: [shared, split] }).kids.map(said), [
    'Today: returns: prices only; calls: nothing.',
    'Planned, one call: returns: prices and tax; calls: once per cart.',
    'Planned, call per item: returns: prices and tax; calls: once per item.',
  ]);
  const three = alone('sentencesForm', { CHG_TEXT: chgText(), el, document: { createTextNode: text => ({ text }) }, variantCols: cols([...VARIANTS, { id: 'per_order', label: 'per order' }]) });
  assert.equal(said(three({ rows: [split] }).kids[3]), 'Planned, per order: gone.', 'a listed variant no row names');
});

test('the sentences form lists the rows that have a text, ends with one full stop and says when a side has none', () => {
  const form = alone('sentencesForm', { CHG_TEXT: chgText(), el, document: { createTextNode: text => ({ text }) }, variantCols: cols(VARIANTS) });
  const read = rows => form({ rows }).kids.map(said);
  assert.deepEqual(read([{ what: 'returns', today: 'prices only', planned: 'prices and tax' }, { what: 'calls', planned: 'the tax calculator.' }]),
    ['Today: returns: prices only.', 'Planned: returns: prices and tax; calls: the tax calculator.']);
  assert.deepEqual(read([{ what: 'call', planned: 'tax per product back' }]), ['Today: not there.', 'Planned: call: tax per product back.']);
  assert.deepEqual(read([{ what: 'holds', today: 'a copy of each price' }]), ['Today: holds: a copy of each price.', 'Planned: gone.']);
});

test('Esc or ✕ gives the focus back to the link when the pop-up had it, and no other way out does', () => {
  const close = ({ kb, inside, focusBack }) => {
    const calls = [], within = {}, card = { hidden: false, contains: x => x === within };
    const world = { chg: { type: 'node', id: 'a', kb }, $: () => card, document: { activeElement: inside ? within : {} },
      chgLink: () => ({ focus: how => calls.push(how?.preventScroll === true ? 'without scrolling' : 'scrolling to it') }) };
    alone('closeChange', world)(focusBack);
    assert.equal(world.chg, null, 'the pop-up is still open');
    assert.equal(card.hidden, true, 'the card is still shown');
    return calls;
  };
  assert.deepEqual(close({ kb: true, inside: true, focusBack: true }), ['scrolling to it'], 'opened by keyboard');
  assert.deepEqual(close({ kb: false, inside: true, focusBack: true }), ['without scrolling'], 'opened with the pointer, focus inside the pop-up');
  assert.deepEqual(close({ kb: false, inside: false, focusBack: true }), [], 'opened with the pointer, focus on the page');
  assert.deepEqual(close({ kb: true, inside: true }), [], 'closed by a press outside');
});

test('a pop-up opened by a click on an arrow stands at the click while the arrow keeps its path, then at the middle of the arrow', () => {
  const canvas = { getBoundingClientRect: () => ({ left: 100, top: 50 }) }, drawn = { mx: 200, my: 120, d: 'M0 0L9 9' };
  const world = { chg: null, chgWas: null, zoom: 2, geo: new Map([['e', drawn]]), CSS: { escape: text => text }, rep: id => id, edgeById: () => ({ from: 'a', to: 'b' }),
    $: id => (id === 'canvas' ? canvas : { focus() {}, querySelector: () => null }), detailOf: () => ({}), stop() {}, showAnchor() {}, drawChange() {} };
  const click = { clientX: 120, clientY: 90, target: { classList: { contains: name => name === 'hit' }, closest: () => null } };
  alone('openChange', world)('edge', 'e', click);
  assert.deepEqual(plain(world.chg), { type: 'edge', id: 'e', kb: false, x: 10, y: 20, d: 'M0 0L9 9' });
  const anchor = () => plain(alone('anchorOf', world)(world.chg));
  assert.deepEqual(anchor(), { left: 120, right: 120, top: 90, bottom: 90 }, 'not at the click');
  world.geo.set('e', { ...drawn, d: 'M0 0L9 40' });
  assert.deepEqual(anchor(), { left: 500, right: 500, top: 290, bottom: 290 }, 'not at the middle of the arrow that moved');
  world.chg = { type: 'edge', id: 'e', kb: true };
  assert.deepEqual(anchor(), { left: 500, right: 500, top: 290, bottom: 290 }, 'opened from the link, not at the middle');
});

test('the flow list shows a today flow and its planned flow once, and the Today view runs the today flow', () => {
  const model = { flows: [
    { id: 'open_today', pair: 'open', title: '1. Open a list (today)' },
    { id: 'open', title: '1. Open a list (planned)' },
    { id: 'lonely_today', pair: 'gone', title: '2. Share a list (today)' },
    { id: 'share', title: '3. Share a list' },
  ] };
  const world = { model, view: 'planned' };
  assert.deepEqual(plain(alone('flowEntries', world)()), [
    { id: 'open', title: '1. Open a list' },
    { id: 'lonely_today', title: '2. Share a list (today)' },
    { id: 'share', title: '3. Share a list' },
  ]);
  const pick = alone('entryFlow', world);
  assert.equal(pick('open'), 'open', 'Planned runs the planned flow');
  world.view = 'compare';
  assert.equal(pick('open'), 'open', 'Compare runs the planned flow');
  world.view = 'today';
  assert.equal(pick('open'), 'open_today', 'Today runs the today flow');
  assert.equal(pick('share'), 'share', 'a flow with no today flow runs itself');
});

