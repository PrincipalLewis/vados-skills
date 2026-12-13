import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const repo = path.join(import.meta.dirname, '../..');
const skill = path.join(repo, 'skills/design-flow-walkthrough');
const text = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
const lines = text.split('\n');
const W1 = 'Run a recheck by a Sonnet subagent with no context? It asks me on this page, takes a few minutes, then reports what was unclear.';
const W1B = 'Run a recheck by a Sonnet subagent with no context? It reads a read-only copy, takes a few minutes, then reports what was unclear.';
const PAGE = 'It asks me on this page', COPY = 'It reads a read-only copy';
const REREAD = "Write the change details in one pass after the rest of the model, and run `date` before the first and after the last. Then, before the first revision goes to the user, have a reader who did not write the `today` cells (a subagent) read 5 of them, spread over the `changed` elements (all of them when fewer), against the code at each element's `source` (in `explain` mode, the code before the PRs). Correct each wrong cell. When that revision goes to the user, say in chat how many of the 5 were wrong, and how long writing the change details took: minutes, and for how many elements.";
const W4 = '[recheck] Reason: ';
const Q = ['Can I say what this does in my own words?', 'Is every word explained on the page?', 'Does it agree with what I read before?', 'Do I know which box or arrow it concerns?'];
const TYPE = 'general-purpose';
const words = s => s.split(/\s+/).filter(Boolean).length;
const SHELL = 'no way to start a reader with no shell';
const AGENT_WORDS = /\b(?:subagent_type|Agent call|fork|general-purpose|Explore)\b/i;
const AGENT_WORDS_OK = [
  // Step 1's research of the repos, not a reader of the recheck.
  ['SKILL.md', '- Read the brief or the PRs, the repos involved and their CLAUDE.md / AGENTS.md. Find the real entry points, contracts, owners and datastores. For more than ~2,000 changed lines, send one Explore agent per repo, asking for components, calls and flows with `path:line` at the head commit.'],
];
const ABSOLUTE_OK = [
  // Where the browsers sit on a Mac.
  ['live/flow-images.mjs', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'],
  ['live/flow-images.mjs', '/Applications/Chromium.app/Contents/MacOS/Chromium'],
  ['live/flow-images.mjs', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'],
  // The server's own routes, not files.
  ['live/server.mjs', '/'], ['live/server.mjs', '/api/state'], ['live/server.mjs', '/api/feedback'],
  // The clone folder, the cloud's shared folder and a link's path on the code host.
  ['SKILL.md', '/tmp/<repo>'], ['SKILL.md', '/mnt/project-files/'], ['references/model.md', '/blob/<sha>/path#L10-L20'],
  // An address the reader's task bans, not a file.
  ['references/recheck-task.md', '/api/'],
];
const LINES_OK = [
  // The browser's throwaway profile.
  ['live/flow-images.mjs', "const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dfw-chrome-'));"],
  // The folder check's list, kept outside the map folder.
  ['live/recheck-folder.mjs', 'const TEMP = os.tmpdir();'],
];
const listed = (list, f, t) => list.some(([r, x]) => r === rel(f) && x === t);

function step(n) {
  const from = lines.findIndex(l => l.startsWith(`## ${n}. `));
  assert.ok(from >= 0, `SKILL.md has no step ${n}`);
  const next = lines.findIndex((l, i) => i > from && l.startsWith('## '));
  return [from, next < 0 ? lines.length : next];
}
// Step 4 has its own "4. " line, so the item is looked up inside step 3 only.
function item() {
  const [from, to] = step(3);
  const start = lines.findIndex((l, i) => i > from && i < to && l.startsWith('4. '));
  assert.ok(start >= 0, 'step 3 has no item 4');
  let end = start + 1;
  while (end < to && lines[end].startsWith('   ')) end++;
  return { start, end, text: lines.slice(start, end).join('\n') };
}
function swap(t) {
  const m = t.match(/put "([^"]+)" for "([^"]+)"/);
  assert.ok(m, 'item 4 has no swap');
  return { to: m[1], from: m[2], at: m.index };
}

function files(dir = skill) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}
const scripts = () => files().filter(f => f.endsWith('.mjs'));
const docs = () => files().filter(f => f.endsWith('.md'));
const rel = f => path.relative(skill, f);
// realpath, so a link out of the folder does not count as inside it.
const inside = f => fs.existsSync(f) && fs.realpathSync(f).startsWith(fs.realpathSync(skill) + path.sep);

test('W1: step 3 item 4 holds the page path ask word for word, 25 words or fewer', () => {
  assert.ok(item().text.includes(`"${W1}"`), 'item 4 has no W1');
  assert.ok(words(W1) <= 25, `W1 has ${words(W1)} words`);
});

test('W1b: item 4 holds the swap that makes it, W1 with the swap equals W1b, 25 words or fewer', () => {
  const s = swap(item().text);
  assert.deepEqual([s.from, s.to], [PAGE, COPY]);
  assert.equal(W1.split(s.from).length, 2, 'the swapped words are not once in W1');
  assert.equal(W1.replace(s.from, s.to), W1B);
  assert.ok(words(W1B) <= 25, `W1b has ${words(W1B)} words`);
  assert.ok(!text.includes(W1B), 'SKILL.md stores W1b whole');
});

test('item 4 makes recheck-copy-reader the condition for any ask, before the ask', () => {
  const t = item().text, cond = t.indexOf('the agent list has `recheck-copy-reader`');
  assert.ok(cond >= 0, 'item 4 does not name recheck-copy-reader as its condition');
  assert.ok(cond < t.indexOf(W1), 'the condition comes after the ask');
});

test('the swap covers no Browser pane and no way to start a reader with no shell', () => {
  const t = item().text, cases = t.slice(t.indexOf(W1) + W1.length, swap(t).at);
  for (const c of ['Browser pane', SHELL]) assert.ok(cases.includes(c), `the swap's cases do not name ${c}: ${cases}`);
});

test("step 2's re-read paragraph is unchanged", () => {
  const [from, to] = step(2);
  assert.ok(lines.slice(from, to).includes(REREAD), "step 2's re-read paragraph changed");
});

test('item 4 keeps the recheck-ids.txt condition, "unclear counts as no" and the line on the re-read', () => {
  const t = item().text;
  for (const s of ['if the folder lacks `recheck-ids.txt`', 'unclear counts as no', "It checks clarity; step 2's re-read checks facts and still runs."]) assert.ok(t.includes(s), `item 4 has no ${s}`);
});

test('item 4, W1 aside, names no subagent, fork or Bash, and a shell only in "no way to start a reader with no shell"', () => {
  const t = item().text.replace(`"${W1}"`, '').replaceAll(SHELL, '');
  assert.doesNotMatch(t, /subagent|fork|bash|shell/i);
});

test('item 4 is 6 lines or fewer and 600 bytes or fewer (150 tokens by bytes / 4), a bound on the item: its "4. " line and the indented lines under it', () => {
  const { start, end, text: t } = item(), bytes = Buffer.byteLength(t);
  assert.ok(end - start <= 6, `item 4 has ${end - start} lines`);
  assert.ok(bytes <= 600, `item 4 is ${bytes} bytes, ${bytes / 4} tokens`);
});

test('no line of SKILL.md outside item 4 names the recheck', () => {
  const { start, end } = item();
  lines.forEach((l, i) => { if (i < start || i >= end) assert.doesNotMatch(l, /recheck/i, `line ${i + 1}`); });
});

test('SKILL.md names references/recheck.md only in item 4, after the yes, never recheck-task, and holds no task line', () => {
  const t = item().text, yes = t.search(/\byes\b/);
  assert.equal(text.split('references/recheck.md').length, 2, 'references/recheck.md is not named exactly once');
  assert.ok(yes >= 0 && t.indexOf('references/recheck.md') > yes, 'references/recheck.md is not named after the yes in item 4');
  assert.ok(!text.includes('recheck-task'), 'SKILL.md names recheck-task');
  for (const s of [W4, ...Q]) assert.ok(!text.includes(s), `SKILL.md holds the task's ${s}`);
});

test('every script imports only node: modules and files in the skill folder', () => {
  for (const file of scripts()) {
    const code = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(code, /\bimport\s*\(|\brequire\s*\(|\bcreateRequire\b/, `${rel(file)}: a dynamic import or a require`);
    const imports = [...code.matchAll(/^\s*import(?:\s[^;'"]*?from\s*|\s*)(['"])([^'"\n]+)\1/gm)].map(m => m[2]);
    assert.equal(imports.length, code.match(/^\s*import(?=[\s'"{*])/gm)?.length ?? 0, `${rel(file)}: an import the check does not read`);
    const reexports = [...code.matchAll(/^\s*export\s*(?:\*[^;'"]*?|\{[^}]*\}\s*)from\s*(['"])([^'"\n]+)\1/gm)].map(m => m[2]);
    for (const name of [...imports, ...reexports]) {
      if (name.startsWith('node:')) continue;
      assert.ok(/^\.{1,2}\//.test(name) && inside(path.resolve(path.dirname(file), name)), `${rel(file)} imports ${name}`);
    }
  }
});

test('every path to a skill file resolves inside the skill folder', () => {
  const named = [];
  for (const file of scripts()) {
    const code = fs.readFileSync(file, 'utf8');
    for (const m of code.matchAll(/(['"`])(\.{1,2}\/[^'"`\s]*)\1/g)) named.push([file, m[2], path.resolve(path.dirname(file), m[2])]);
    // A file a script reads beside itself is named on the line that holds import.meta.
    for (const line of code.split('\n').filter(l => /\bimport\.meta\.(?:url|dirname|filename)\b/.test(l))) {
      for (const m of line.matchAll(/(['"])([\w.-]+\.\w+)\1/g)) named.push([file, m[2], path.resolve(path.dirname(file), m[2])]);
    }
  }
  const trim = p => p.replace(/[.,;:]+$/, '');
  for (const file of docs()) {
    const doc = fs.readFileSync(file, 'utf8');
    for (const m of doc.matchAll(/\]\(([^)\s#]+)/g)) if (!/^[a-z]+:/i.test(m[1])) named.push([file, m[1], path.resolve(path.dirname(file), m[1])]);
    for (const m of doc.matchAll(/(?<![\w.-])(\.{1,2}\/[^\s`'")]*)/g)) named.push([file, m[1], path.resolve(path.dirname(file), trim(m[1]))]);
    for (const m of doc.matchAll(/(?:<skill>|\$\{CLAUDE_SKILL_DIR\})\/([^\s`'")]+)/g)) named.push([file, m[0], path.resolve(skill, trim(m[1]))]);
    for (const m of doc.matchAll(/(?<![\w./<>-])((?:live|references|agents)\/[\w./-]+)/g)) named.push([file, m[1], path.resolve(skill, trim(m[1]))]);
    for (const m of doc.matchAll(/(?<![\w./<>-])([\w-]+\.mjs)\b/g)) named.push([file, m[1], path.join(skill, 'live', m[1])]);
  }
  assert.ok(named.some(([f, p]) => rel(f) === 'live/recheck-task.mjs' && p === '../references/recheck-task.md'), "the check does not read recheck-task.mjs's template path");
  for (const [file, p, resolved] of named) assert.ok(inside(resolved), `${rel(file)} names ${p}, which is not a file in the skill folder`);
  for (const file of files()) {
    assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /skills\/|\.claude\/|<skill>\/\.\.|CLAUDE_SKILL_DIR\}\/\.\./, `${rel(file)} names a path into another skill`);
  }
});

test('absolute and home paths only from a fixed allowlist, and no script names a bare ".." segment', () => {
  for (const file of [...scripts(), ...docs()]) {
    const code = fs.readFileSync(file, 'utf8'), mjs = file.endsWith('.mjs');
    // A quote right after / or \ sits in a regex or an escape, not at a literal's start.
    const found = mjs ? [...code.matchAll(/(?<![/\\])(['"`])([/~][^'"`\n]*)\1/g)].map(m => m[2])
      : [...code.matchAll(/(?<![\w.:/<>})\]-])(?:\/[\w.<~]|~(?![\d\s]))[^\s`"')]*/g)].map(m => m[0]);
    for (const p of found) assert.ok(listed(ABSOLUTE_OK, file, p), `${rel(file)} names ${p}`);
    code.split('\n').forEach((l, i) => {
      if (listed(LINES_OK, file, l.trim())) return;
      assert.doesNotMatch(l, /homedir|tmpdir/, `${rel(file)}:${i + 1} names the home or temp folder`);
      if (mjs) assert.doesNotMatch(l, /(['"`])\.\.\1/, `${rel(file)}:${i + 1} names a bare '..'`);
    });
  }
});

test('the only subagent_type value in the skill is general-purpose, in references/recheck.md', () => {
  const typeLines = docs().flatMap(f => fs.readFileSync(f, 'utf8').split('\n').filter(l => l.includes('`subagent_type`')).map(l => [f, l]));
  assert.deepEqual([...new Set(typeLines.map(([f]) => rel(f)))], ['references/recheck.md'], 'subagent_type is named outside references/recheck.md, or nowhere');
  for (const [f, l] of typeLines) {
    for (const [, v] of l.matchAll(/`([^`]+)`/g)) if (v !== 'subagent_type') assert.equal(v, `"${TYPE}"`, `${rel(f)}: subagent_type ${v}`);
  }
  const session = fs.readFileSync(path.join(skill, 'references/recheck.md'), 'utf8');
  const named = [...session.matchAll(/`"?([\w-]+:[\w-]+|[\w-]+-reader|general-purpose|Explore)"?`/g)].map(m => m[1]);
  assert.deepEqual([...new Set(named)], [TYPE], 'references/recheck.md names another agent type');
});

test('outside references/recheck.md no file names an agent type, an Agent call or a fork; inside it a fork is only "never a fork"', () => {
  for (const file of [...scripts(), ...docs()]) {
    if (rel(file) === 'references/recheck.md') continue;
    fs.readFileSync(file, 'utf8').split('\n').forEach((l, i) => {
      if (!listed(AGENT_WORDS_OK, file, l)) assert.doesNotMatch(l, AGENT_WORDS, `${rel(file)}:${i + 1}`);
    });
  }
  const session = fs.readFileSync(path.join(skill, 'references/recheck.md'), 'utf8');
  assert.match(session, /\bnever a fork\b/i, 'references/recheck.md does not say never a fork');
  assert.doesNotMatch(session.replace(/\bnever a fork\b/gi, ''), /\bfork\b/i, 'references/recheck.md names a fork other than "never a fork"');
});

test('every skill file is .mjs, .md, .html or .json, and the .html and .json files are the ones of today', () => {
  for (const f of files()) assert.ok(['.mjs', '.md', '.html', '.json'].includes(path.extname(f)), `${rel(f)} is another file type`);
  assert.deepEqual(files().map(rel).filter(f => /\.(?:html|json)$/.test(f)).sort(), ['live/graph.html', 'references/example-model.json']);
});

test('FR-003 AC 5: the skill folder has no agents/ folder', () => {
  assert.equal(fs.lstatSync(path.join(skill, 'agents'), { throwIfNoEntry: false }), undefined, 'the skill folder has an agents/ folder');
});

test('the repo has no package.json and no installed modules', () => {
  const found = [];
  const walk = dir => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === '.git') continue;
      const p = path.join(dir, e.name);
      if (e.name === 'package.json' || e.name === 'node_modules') found.push(path.relative(repo, p));
      else if (e.isDirectory()) walk(p);
    }
  };
  walk(repo);
  assert.deepEqual(found, []);
});

test('no script reaches an address other than 127.0.0.1, and only flow-images.mjs starts a process, a headless browser', () => {
  for (const file of scripts()) {
    const code = fs.readFileSync(file, 'utf8');
    for (const [a, host] of code.matchAll(/\bhttps?:\/\/([\w.-]+)/g)) assert.equal(host, '127.0.0.1', `${rel(file)} names ${a}`);
    for (const [call] of code.matchAll(/\.listen\([^)]*\)/g)) assert.ok(call.includes("'127.0.0.1'"), `${rel(file)}: ${call}`);
    assert.doesNotMatch(code, /\bfetch\s*\(|\bhttps?\.(?:request|get)\s*\(|xdg-open|\bprocess\.(?:binding|dlopen)\b/, `${rel(file)} opens a connection or a browser, or loads native code`);
    for (const [, mod] of code.matchAll(/['"`]node:(child_process|https|http2|net|tls|dgram|dns|worker_threads|vm)['"`]/g)) {
      assert.ok(mod === 'child_process' && rel(file) === path.join('live', 'flow-images.mjs'), `${rel(file)} uses node:${mod}`);
    }
    if (/['"`]node:child_process['"`]/.test(code)) {
      assert.equal(rel(file), path.join('live', 'flow-images.mjs'), `${rel(file)} starts a process`);
      for (const flag of ["'--headless=new'", '`--user-data-dir=${profile}`']) assert.ok(code.includes(flag), `flow-images.mjs runs the browser without ${flag}`);
    }
  }
});
