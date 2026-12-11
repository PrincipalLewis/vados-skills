import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '../..');
const MANIFEST = path.join(root, '.claude-plugin/marketplace.json');
const SKILL = './skills/design-flow-walkthrough';
const AGENTS = [`${SKILL}/agents/recheck-reader.md`, `${SKILL}/agents/recheck-copy-reader.md`];

const manifest = () => JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));

function entry() {
  const plugin = manifest().plugins.find(p => p.name === 'design-flow-walkthrough');
  assert.ok(plugin, 'no design-flow-walkthrough entry in the marketplace file');
  return plugin;
}

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (e.name === '.git') return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? files(full) : [full];
  });
}

test('the marketplace file parses', () => {
  assert.doesNotThrow(manifest);
});

test('the entry lists both reader files under agents as ./ paths that exist', () => {
  const plugin = entry();
  assert.deepEqual(plugin.agents, AGENTS);
  for (const file of plugin.agents) {
    assert.ok(file.startsWith('./'), `${file} does not start with ./`);
    const full = path.resolve(root, plugin.source, file);
    assert.ok(full.startsWith(root + path.sep), `${file} is outside the plugin root`);
    assert.ok(fs.statSync(full, { throwIfNoEntry: false })?.isFile(), `${file} does not exist`);
  }
});

test('the entry keeps its skills and strict false', () => {
  const plugin = entry();
  assert.deepEqual(plugin.skills, [SKILL]);
  assert.equal(plugin.strict, false);
});

test('the repo holds no plugin.json', () => {
  // With strict false, a plugin.json beside an entry that lists agents stops the plugin from loading.
  const found = files(root).filter(file => path.basename(file) === 'plugin.json').map(file => path.relative(root, file));
  assert.deepEqual(found, []);
});
