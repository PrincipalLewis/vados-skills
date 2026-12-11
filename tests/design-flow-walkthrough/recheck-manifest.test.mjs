import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '../..');
const MANIFEST = path.join(root, '.claude-plugin/marketplace.json');
const SKILL = './skills/design-flow-walkthrough';
const AGENTS = [`${SKILL}/agents/recheck-reader.md`, `${SKILL}/agents/recheck-copy-reader.md`];
const ABSENT = ['hooks', 'mcpServers', 'commands', 'lspServers', 'outputStyles'];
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

function frontmatterName(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  assert.equal(lines[0], '---', `${file}: the file does not start with its frontmatter`);
  const end = lines.indexOf('---', 1);
  assert.ok(end > 1, `${file}: the frontmatter has no end line`);
  const line = lines.slice(1, end).find(l => l.startsWith('name: '));
  assert.ok(line, `${file}: the frontmatter has no name`);
  return line.slice('name: '.length);
}

test('the marketplace file parses', () => {
  assert.doesNotThrow(manifest);
});

test('the entry lists both reader files under agents as ./ paths that exist', () => {
  const plugin = entry();
  assert.deepEqual(plugin.agents, AGENTS);
  const pluginRoot = fs.realpathSync(path.resolve(root, plugin.source));
  for (const file of plugin.agents) {
    assert.ok(file.startsWith('./'), `${file} does not start with ./`);
    const full = path.resolve(root, plugin.source, file);
    assert.ok(fs.statSync(full, { throwIfNoEntry: false })?.isFile(), `${file} does not exist`);
    // A symlink pointing out of the repo passes a string check on the unresolved path.
    assert.ok(fs.realpathSync(full).startsWith(pluginRoot + path.sep), `${file} is outside the plugin root`);
  }
});

test("each reader file's frontmatter name is its file stem", () => {
  const plugin = entry();
  for (const file of plugin.agents) {
    const full = path.resolve(root, plugin.source, file);
    assert.equal(frontmatterName(full), path.basename(file, '.md'), file);
  }
});

test('the entry keeps its skills and strict false', () => {
  const plugin = entry();
  assert.deepEqual(plugin.skills, [SKILL]);
  assert.equal(plugin.strict, false);
});

test('the entry registers nothing beyond the skill and the two agents', () => {
  const plugin = entry();
  for (const key of ABSENT) assert.ok(!(key in plugin), `the entry holds ${key}`);
});

test('the repo holds no plugin.json', () => {
  // With strict false, a plugin.json beside an entry that lists agents stops the plugin from loading.
  const found = files(root).filter(file => path.basename(file) === 'plugin.json').map(file => path.relative(root, file));
  assert.deepEqual(found, []);
});
