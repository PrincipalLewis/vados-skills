import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as model from '../../skills/design-flow-walkthrough/live/model.mjs';

const file = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough/references/example-model.json');
const m = JSON.parse(fs.readFileSync(file, 'utf8'));
const all = [...m.nodes, ...m.edges];
const details = all.map(x => x.changeDetail).filter(Boolean);
const node = id => m.nodes.find(n => n.id === id);
const rows = x => x?.changeDetail?.rows ?? [];
const same = (a, b) => a.what === b.what && a.today === b.today && a.planned === b.planned;

test('the example passes the strict level and misses no detail', () => {
  model.validate(m, { strict: true });
  assert.deepEqual(model.missingDetail(m), []);
});

test('every changed and proposed box and arrow of the example has a detail', () => {
  const flagged = all.filter(x => x.status === 'changed' || x.status === 'proposed');
  assert.deepEqual(flagged.filter(x => !x.changeDetail).map(x => x.id), []);
});

test('the example has an element with steps and one with an open line', () => {
  assert.ok(details.some(d => d.steps?.today?.length > 0 || d.steps?.planned?.length > 0), 'no element has steps');
  assert.ok(details.some(d => d.open?.length > 0), 'no element has an open line');
});

test('no arrow of the example repeats a row of the box at either of its ends', () => {
  const pairs = m.edges.flatMap(e => rows(e).flatMap(r => [e.from, e.to].flatMap(id => rows(node(id)).map(b => [e.id, r, b]))));
  assert.ok(pairs.length > 0, 'no row of an arrow was compared with a row of a box');
  assert.deepEqual(pairs.filter(([, r, b]) => same(r, b)).map(([id, r]) => `edge ${id}: ${r.what}`), []);
});

test('the description of the changed box of the example says today only', () => {
  const told = m.nodes.filter(n => n.status === 'changed').map(n => n.description);
  assert.ok(told.length > 0, 'no changed box');
  assert.deepEqual(told.filter(t => /would|New:/.test(t)), []);
});

test('the detail quoted in model.md is the one cart_svc carries', () => {
  const quoted = fs.readFileSync(path.join(path.dirname(file), 'model.md'), 'utf8').match(/```json\n("changeDetail": [\s\S]*?)\n```/);
  assert.ok(quoted, 'model.md quotes no changeDetail');
  assert.deepEqual(JSON.parse(`{${quoted[1]}}`).changeDetail, node('cart_svc').changeDetail);
});
