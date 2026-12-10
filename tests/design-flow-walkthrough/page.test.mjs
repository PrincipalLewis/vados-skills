import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const html = fs.readFileSync(path.join(import.meta.dirname, '../../skills/design-flow-walkthrough/live/graph.html'), 'utf8');
const code = html.slice(html.lastIndexOf('<script>') + '<script>'.length, html.lastIndexOf('</script>'));
const INTRO = 'Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned.';
const FAULTY = 'The model file has faults; showing the last loaded version.';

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
