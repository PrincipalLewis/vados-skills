import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '../..');
const MANIFEST = path.join(root, '.claude-plugin/marketplace.json');
const SOURCE = './skills/design-flow-walkthrough';
const KEYS = ['name', 'description', 'source', 'strict', 'skills', 'license', 'homepage', 'repository', 'category', 'keywords'];
const ABSENT = ['agents', 'hooks', 'mcpServers', 'commands', 'lspServers', 'outputStyles'];
const REMOVED_READERS = ['recheck-reader', 'recheck-copy-reader'];
const SKIPPED = ['.git', 'node_modules'];

const manifest = () => JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));

function entry() {
  const plugin = manifest().plugins.find(p => p.name === 'design-flow-walkthrough');
  assert.ok(plugin, 'no design-flow-walkthrough entry in the marketplace file');
  return plugin;
}

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (SKIPPED.includes(e.name)) return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? files(full) : [full];
  });
}

test('the marketplace file parses', () => {
  assert.doesNotThrow(manifest);
});

test('the entry installs only the skill folder, lists it as the plugin root, and has no agents key', () => {
  const plugin = entry();
  assert.equal(plugin.source, SOURCE);
  assert.deepEqual(plugin.skills, ['./']);
  assert.ok(fs.existsSync(path.join(root, SOURCE, 'SKILL.md')), 'no SKILL.md at the source root');
  assert.ok(!('agents' in plugin), 'the entry holds agents');
});

test('the entry keeps strict false and its other keys as before', () => {
  const plugin = entry();
  assert.equal(plugin.strict, false);
  assert.deepEqual(Object.keys(plugin), KEYS);
});

test('the entry registers nothing beyond the skill', () => {
  const plugin = entry();
  for (const key of ABSENT) assert.ok(!(key in plugin), `the entry holds ${key}`);
});

test('the repo holds no plugin.json', () => {
  // With strict false, a plugin.json that declares components conflicts with the entry and the plugin does not load.
  const found = files(root).filter(file => path.basename(file) === 'plugin.json').map(file => path.relative(root, file));
  assert.deepEqual(found, []);
});

test('the README names no agent file and no copy into an agents folder', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const name of REMOVED_READERS) assert.ok(!readme.includes(name), `the README names ${name}`);
  assert.doesNotMatch(readme, /\bagents\/|\/agents\b|agents folder/i, 'the README names an agents folder');
});
