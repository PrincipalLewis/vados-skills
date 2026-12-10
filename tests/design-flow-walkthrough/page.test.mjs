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
const INTRO = 'Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned.';
const FAULTY = 'The model file has faults; showing the last loaded version.';
// The wordings of the pop-up, its link and the side panel by their key in CHG_TEXT; a dot goes into the nested object of the marks.
const POP_UP = {
  why: 'Why', today: 'Today', planned: 'Planned', open: 'Open', notThere: 'Not there', gone: 'Gone',
  'marks.new': 'new', 'marks.changed': 'changed', 'marks.gone': 'gone',
  rows: 'Rows', flow: 'Small flow', sentences: 'Sentences', close: 'Close',
  noSteps: 'No inner steps for this element.', todayNone: 'Today: not there.', plannedNone: 'Planned: gone.',
  toPlanned: 'Today → Planned', link: 'Today → Planned ▸', notWritten: 'Change detail was not written for this map.',
};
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

test("the page's script parses", () => {
  assert.doesNotThrow(() => new vm.Script(code));
});

test('CHG_TEXT holds the intro sentence and the line for a faulty model file', () => {
  const text = chgText();
  assert.equal(text.intro, INTRO);
  assert.equal(text.faulty, FAULTY);
});

test('the intro has a key for a map with a change detail and keeps the earlier key', () => {
  assert.ok(html.includes('dfw-intro2-'), 'no dfw-intro2- key');
  assert.ok(html.includes('dfw-intro-'), 'no dfw-intro- key');
});

test('nothing calls the status-only hide test', () => {
  assert.ok(!html.includes('hideStatus('), 'hideStatus( is still called');
});

for (const [key, wording] of Object.entries(POP_UP)) {
  test(`CHG_TEXT.${key} is ${JSON.stringify(wording)}`, () => {
    assert.equal(key.split('.').reduce((o, k) => o?.[k], chgText()), wording);
  });
}

test('CHG_TEXT as a whole is the wordings written out here, with no key more and none less', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(chgText())), WORDINGS);
});

test('the pop-up is one dialog element after the map and the side panel', () => {
  assert.equal(html.split('id="chg"').length - 1, 1, 'elements with id="chg"');
  const tag = /<\w+[^<>]*\sid="chg"[^<>]*>/.exec(html);
  assert.ok(tag, 'id="chg" is not on an element');
  assert.match(tag[0], /\srole="dialog"/);
  for (const before of ['id="viewport"', '</aside>']) assert.ok(tag.index > html.lastIndexOf(before), `the pop-up is not after ${before}`);
});

test('the pop-up gives its table the font of the card and is not shown in a flow picture', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.chg\s+table\s*\{\s*font\s*:\s*inherit\s*;?\s*\}/);
  assert.match(style, /\.image\s+\.chg\s*(?:,[^{}]*)?\{[^{}]*display\s*:\s*none/);
});

test('the link to the pop-up is not shown in a flow picture', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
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
  assert.equal(tag[1], POP_UP.link);
});

test('the spacer of the head row goes when the step line shows, whatever stands between them', () => {
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.match(style, /\.mini-step:not\(\[hidden\]\)\s*~\s*\.spacer/);
  assert.doesNotMatch(style, /\.mini-step:not\(\[hidden\]\)\s*\+\s*\.spacer/);
});

test('the flag as a way in and the link have their classes', () => {
  for (const name of ['has-change', 'chg-link']) assert.ok(html.includes(name), `${name} is not in the page`);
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

test('the pop-up can take focus without being a tab stop', () => {
  assert.match(/<\w+[^<>]*\sid="chg"[^<>]*>/.exec(html)?.[0] ?? '', /\stabindex="-1"/);
});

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

test('the page keeps the form of the pop-up under dfw-chg-form', () => {
  assert.ok(html.includes('dfw-chg-form'), 'no dfw-chg-form key');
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
