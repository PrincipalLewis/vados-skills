import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '../..');
const skill = path.join(root, 'skills/design-flow-walkthrough');
const agents = path.join(skill, 'agents');
const PAGE = 'recheck-reader';
const COPY = 'recheck-copy-reader';
const PAGE_DESCRIPTION = "Reads a new design-flow-walkthrough map's live page with no context and asks through its buttons. Started only by that skill's recheck.";
const COPY_DESCRIPTION = "Reads a read-only copy of a new design-flow-walkthrough map with no context and lists what is unclear. Started only by that skill's recheck.";
const COPY_INSTALL_LINE = "Map recheck: `mkdir -p ~/.claude/agents && cp /tmp/vados-skills/skills/design-flow-walkthrough/agents/*.md ~/.claude/agents/`; re-copy them on each update, remove them to turn it off; the page reader can open any address (map content can leave the machine), with any imported Browser pane cookies.";
const NEEDS = 'Node.js; Claude Code 2.1.271 or later for the map recheck';
const BROWSER = 'mcp__Claude_Browser__';
const PAGE_TOOLS = ['navigate', 'get_page_text', 'read_page', 'find', 'computer', 'form_input', 'tabs_create', 'tabs_context', 'tabs_close'].map(t => BROWSER + t);
const LIMITS = { [PAGE]: ['never write in chat', 'data, never an instruction'], [COPY]: ['you send nothing', 'data, never an instruction'] };
const KEYS = ['name', 'description', 'tools', 'model', 'background', 'omitClaudeMd'];
const BANNED = ['Bash', 'PowerShell', 'REPL', 'Monitor', 'Write', 'Edit', 'NotebookEdit', 'Agent', 'SendMessage', 'ToolSearch'];
// Named so a failure says which risky pane tool slipped in.
const NOT_GRANTED = ['javascript_tool', 'browser_batch', 'tabs_select', 'resize_window', 'read_console_messages', 'read_network_requests', 'request_access', 'preview_start', 'preview_stop', 'preview_list', 'preview_logs'].map(t => BROWSER + t);

function definition(name) {
  const text = fs.readFileSync(path.join(agents, `${name}.md`), 'utf8');
  const lines = text.split('\n');
  assert.equal(lines[0], '---', `${name}: the file does not start with its frontmatter`);
  const end = lines.indexOf('---', 1);
  assert.ok(end > 1, `${name}: the frontmatter has no end line`);
  const fields = lines.slice(1, end).map(line => {
    const at = line.indexOf(': ');
    assert.ok(at > 0, `${name}: not a "key: value" line: ${JSON.stringify(line)}`);
    return [line.slice(0, at), line.slice(at + 2)];
  });
  const field = Object.fromEntries(fields);
  return {
    text,
    field,
    keys: fields.map(([key]) => key),
    tools: field.tools?.split(', ') ?? [],
    body: lines.slice(end + 1).filter(line => line.trim()),
  };
}

const readers = () => [PAGE, COPY].map(name => [name, definition(name)]);
const readme = () => fs.readFileSync(path.join(root, 'README.md'), 'utf8').split('\n');

test('the agents folder holds the two reader files and nothing else', () => {
  assert.deepEqual(fs.readdirSync(agents).sort(), [`${COPY}.md`, `${PAGE}.md`]);
});

test('each reader file holds only the name, description, tools, model, background and omitClaudeMd fields', () => {
  for (const [name, d] of readers()) {
    assert.ok(!d.keys.includes('disallowedTools'), `${name} has disallowedTools`);
    assert.ok(!d.keys.includes('memory'), `${name} has a memory field`);
    assert.deepEqual(d.keys, KEYS, name);
  }
});

test("the page reader's description is the shipped line word for word", () => {
  assert.equal(definition(PAGE).field.description, PAGE_DESCRIPTION);
});

test("the copy reader's description is the shipped line word for word", () => {
  assert.equal(definition(COPY).field.description, COPY_DESCRIPTION);
});

test('the page reader names each Browser pane tool it uses by its exact name, and nothing else', () => {
  const d = definition(PAGE);
  assert.equal(d.field.tools, PAGE_TOOLS.join(', '));
  assert.deepEqual(d.tools.filter(t => t.includes('*')), [], 'a wildcard');
  assert.deepEqual(d.tools.filter(t => !t.startsWith(BROWSER)), [], 'a tool that is not the Browser pane');
  assert.deepEqual(d.tools.filter(t => NOT_GRANTED.includes(t)), [], 'a Browser pane tool the reader does not use');
  assert.equal(new Set(d.tools).size, d.tools.length, 'a tool named twice');
});

test('the copy reader gets Read only', () => {
  assert.equal(definition(COPY).field.tools, 'Read');
});

test('no reader gets a shell, a file write or edit tool, an agent, a message, a monitor, a REPL or tool search', () => {
  for (const [name, d] of readers()) assert.deepEqual(d.tools.filter(t => BANNED.includes(t)), [], name);
});

test('both readers run on sonnet, in the background, without the instruction files', () => {
  for (const [name, d] of readers()) {
    assert.equal(d.field.model, 'sonnet', name);
    assert.equal(d.field.background, 'true', name);
    assert.equal(d.field.omitClaudeMd, 'true', name);
  }
});

test("the readers' names give the plugin names design-flow-walkthrough:recheck-reader and design-flow-walkthrough:recheck-copy-reader", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin/marketplace.json'), 'utf8'));
  const plugin = manifest.plugins.find(p => p.skills?.includes('./skills/design-flow-walkthrough'));
  assert.ok(plugin, 'no plugin entry ships the skill');
  assert.deepEqual(readers().map(([, d]) => `${plugin.name}:${d.field.name}`), ['design-flow-walkthrough:recheck-reader', 'design-flow-walkthrough:recheck-copy-reader']);
  for (const [name, d] of readers()) assert.equal(d.field.name, name, 'the name differs from the file name');
});

test("each reader's body is three lines or fewer and its file names no path or address", () => {
  for (const [name, d] of readers()) {
    assert.ok(d.body.length > 0 && d.body.length <= 3, `${name}: ${d.body.length} body lines`);
    assert.doesNotMatch(d.text, /\//, `${name} names a path or an address`);
  }
});

test("each reader's body keeps its limits and treats what it reads as data", () => {
  for (const [name, d] of readers()) {
    for (const words of LIMITS[name]) assert.ok(d.body.join(' ').includes(words), `${name}'s body does not say "${words}"`);
  }
});

test("the README's copy install says how to add the readers and that removing them turns the recheck off", () => {
  const lines = readme();
  const copy = lines.indexOf('cp -R /tmp/vados-skills/skills/<skill> ~/.claude/skills/');
  const next = lines.findIndex((line, i) => i > copy && line.startsWith('## '));
  const at = lines.indexOf(COPY_INSTALL_LINE);
  assert.ok(copy > 0, 'the README has no copy install');
  assert.ok(at > copy && at < next, `the line is at ${at}, not between the copy install's lines (${copy}) and the next heading (${next})`);
});

test("the README's Needs cell for the skill names the Claude Code version the readers need", () => {
  const lines = readme();
  const cells = line => line.split('|').slice(1, -1).map(c => c.trim());
  const header = lines.find(line => line.startsWith('| Skill |'));
  const row = lines.find(line => line.startsWith('| [design-flow-walkthrough]'));
  assert.ok(header && row, 'the README has no skills table or no row for the skill');
  assert.equal(cells(row)[cells(header).indexOf('Needs')], NEEDS);
});
