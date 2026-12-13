import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = path.join(skill, 'live', 'recheck-folder.mjs');
const example = path.join(skill, 'references', 'example-model.json');
const USAGE = 'Usage: node recheck-folder.mjs before <review-folder> | after <review-folder> <publishes> [--server-output <file>] [own-path...]';
const NOT_LIST = 'The list is not a folder list.';
const INSIDE = 'The list must be outside the map folder.';
const NOT_RUN = 'Folder check: not run.\n';
const CLEAR = 'Folder check: clear.\n';
const found = (lines, first = lines[0].split(' ').slice(2).join(' ')) => [...lines, `Folder check: ${lines.length} other change(s), first ${first}.`].map(l => `${l}\n`).join('');

// One line, so a failure can be read from the workflow's log.
const said = r => `actual ${JSON.stringify({ status: r.status, stdout: r.stdout, stderr: r.stderr })}`;
const sha = (algo, data) => crypto.createHash(algo).update(data).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const exec = (args, env = {}) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 30000, env: { ...process.env, ...env } });

const ID = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
// Keys in the order the server stores them.
const entry = (n, { type = 'explain', targetType = 'node', targetId = 'cart_svc', optionId, sender, text } = {}) => JSON.stringify({
  id: ID(n), createdAt: `2026-01-01T10:00:${String(n).padStart(2, '0')}.000Z`, type, targetType, targetId, ...(optionId ? { optionId } : {}),
  flowId: 'main', stepId: 's4', version: 'a'.repeat(64), revision: 1, ...(sender ? { sender } : {}), ...(text ? { text } : {}),
});
const printed = (n, type = 'explain', targetId = 'cart_svc') => `FEEDBACK ${ID(n)} ${type} node=${targetId}`;
const USER = entry(1, { type: 'note', targetId: 'tax', text: 'Make this call async.' });

// A scratch copy of the cart folder as the session leaves it just before the reader starts.
function map(t) {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'recheck-folder-test-')));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const dir = path.join(base, 'map'), temp = path.join(base, 'temp');
  fs.mkdirSync(path.join(dir, 'flows'), { recursive: true });
  fs.mkdirSync(temp);
  fs.copyFileSync(example, path.join(dir, 'model.json'));
  fs.writeFileSync(path.join(dir, 'feedback.ndjson'), `${USER}\n`);
  fs.writeFileSync(path.join(dir, 'recheck-ids.txt'), '');
  fs.writeFileSync(path.join(dir, 'design-notes.md'), 'Open: the tax rule.\n');
  fs.writeFileSync(path.join(dir, 'flows', 'main.png'), 'not a real image');
  return {
    base, dir, temp, at: name => path.join(dir, name),
    list: path.join(temp, `recheck-folder-${sha('sha1', dir).slice(0, 12)}.json`),
    // Each test lists into its own temp folder, so the lists of parallel runs never meet.
    run: (...args) => exec(args, { TMPDIR: temp }),
  };
}
function listed(m) {
  const r = m.run('before', m.dir);
  assert.equal(r.status, 0, said(r));
  return r;
}
const append = (m, ...lines) => fs.appendFileSync(m.at('feedback.ndjson'), lines.map(l => `${l}\n`).join(''));
const publish = (m, by, change = x => x) => {
  const model = read(m.at('model.json'));
  fs.writeFileSync(m.at('model.json'), JSON.stringify(change({ ...model, revision: model.revision + by }), null, 2) + '\n');
};
const output = (m, ...lines) => {
  const file = path.join(m.base, 'server-output.txt');
  const start = ['REVIEW_URL http://127.0.0.1:47900/?token=made-up-user-token', 'READER_URL http://127.0.0.1:53211/?token=recheck-made-up', `MODEL ${m.at('model.json')}`, `FEEDBACK ${m.at('feedback.ndjson')}`];
  fs.writeFileSync(file, [...start, printed(1, 'note', 'tax'), ...lines].map(l => `${l}\n`).join(''));
  return file;
};
const STAMPED = [entry(2, { sender: 'recheck', text: '[recheck] Reason: a word. What does the cart service own?' }), entry(3, { type: 'note', targetId: 'tax', sender: 'recheck', text: '[recheck] Reason: a term. What is a tax line?' })];
const OWN = ['design-notes.md', 'snapshot.html', 'flows'];

// Only what the session and the server do during a run.
function sessionRun(m) {
  publish(m, 2);
  append(m, ...STAMPED, entry(4, { type: 'note', targetId: 'tax', text: 'Keep the old total.' }), entry(5, { type: 'choose', targetType: 'choice', targetId: 'calc_owner', optionId: 'in_cart' }));
  fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n${ID(3)}\n`);
  fs.writeFileSync(m.at('.watching'), '');
  fs.writeFileSync(m.at('design-notes.md'), 'Open: the tax rule. Answered in revision 3.\n');
  fs.writeFileSync(m.at('snapshot.html'), '<html></html>\n');
  fs.writeFileSync(m.at('flows/main.png'), 'another image');
  fs.writeFileSync(m.at('flows/degraded.png'), 'a new image');
  return output(m, printed(2), printed(3, 'note', 'tax'), printed(4, 'note', 'tax'), `FEEDBACK ${ID(5)} choose choice=calc_owner option=in_cart`);
}

// Every name under a folder with its link target or its bytes' hash.
function tree(dir, rel = '') {
  return fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap(e => {
    const p = path.join(rel, e.name), full = path.join(dir, p);
    if (e.isSymbolicLink()) return [[p, 'link', fs.readlinkSync(full)]];
    return e.isDirectory() ? [[p, 'folder'], ...tree(dir, p)] : [[p, sha('sha256', fs.readFileSync(full))]];
  });
}

test('only the session\'s and the server\'s changes: Folder check: clear., exit 0', t => {
  const m = map(t);
  listed(m);
  const out = sessionRun(m);
  const r = m.run('after', m.dir, '2', '--server-output', out, ...OWN);
  assert.deepEqual([r.status, r.stdout, r.stderr], [0, CLEAR, ''], said(r));
});

test('one file added by hand: its OTHER line, then 1 other change(s), first that path, exit 1', t => {
  const m = map(t);
  listed(m);
  const out = sessionRun(m);
  fs.writeFileSync(m.at('notes.txt'), 'written by hand\n');
  const r = m.run('after', m.dir, '2', '--server-output', out, ...OWN);
  assert.deepEqual([r.status, r.stdout], [1, 'OTHER added notes.txt\nFolder check: 1 other change(s), first notes.txt.\n'], said(r));
});

test('a stamp already in the listed log: recheck-ids.txt holding its id and the new stamp\'s is clear', t => {
  const m = map(t);
  append(m, STAMPED[0]);
  fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n`);
  listed(m);
  append(m, STAMPED[1]);
  fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n${ID(3)}\n`);
  const r = m.run('after', m.dir, '0', '--server-output', output(m, printed(3, 'note', 'tax')));
  assert.deepEqual([r.status, r.stdout], [0, CLEAR], said(r));
});

test('.watching removed, with no publish and no server output, is clear', t => {
  const m = map(t);
  fs.writeFileSync(m.at('.watching'), '');
  listed(m);
  fs.rmSync(m.at('.watching'));
  const r = m.run('after', m.dir, '0');
  assert.deepEqual([r.status, r.stdout], [0, CLEAR], said(r));
});

test('without the server output, added entries pass on their form alone and recheck-ids.txt is not compared', t => {
  const m = map(t);
  listed(m);
  append(m, entry(5, { sender: 'recheck' }));
  fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(9)}\n`);
  const r = m.run('after', m.dir, '0');
  assert.deepEqual([r.status, r.stdout], [0, CLEAR], said(r));
});

test('a link is listed with its target and never followed: a change inside its target is no change', t => {
  const m = map(t), outside = path.join(m.base, 'outside');
  fs.mkdirSync(outside);
  fs.writeFileSync(path.join(outside, 'kept.txt'), 'one');
  fs.symlinkSync(outside, m.at('elsewhere'));
  listed(m);
  fs.writeFileSync(path.join(outside, 'kept.txt'), 'two');
  fs.writeFileSync(path.join(outside, 'more.txt'), 'three');
  const r = m.run('after', m.dir, '0');
  assert.deepEqual([r.status, r.stdout], [0, CLEAR], said(r));
});

// Each rule alone, after a clean before: [name, before the list, the change and the after arguments, the OTHER lines].
const RULES = [
  ['model.json changed with 0 publishes', null, m => { publish(m, 1); return ['0']; }, ['OTHER changed model.json']],
  ['model.json with its revision off by one from the publishes', null, m => { publish(m, 1); return ['2']; }, ['OTHER changed model.json']],
  ['model.json unchanged after 1 publish', null, () => ['1'], ['OTHER changed model.json']],
  ['model.json with the right revision that the model check refuses', null, m => { publish(m, 1, x => ({ ...x, flows: [] })); return ['1']; }, ['OTHER changed model.json']],
  ['model.json changed with 0 publishes, though named as an own path', null, m => { publish(m, 1); return ['0', 'model.json']; }, ['OTHER changed model.json']],
  ['a listed feedback.ndjson line edited', null, m => { fs.writeFileSync(m.at('feedback.ndjson'), `${USER.replace('async', 'sync!')}\n`); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['a listed feedback.ndjson line dropped', null, m => { fs.writeFileSync(m.at('feedback.ndjson'), ''); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line that is not JSON', null, m => { append(m, '{"id": "not json'); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line with a key the server never writes', null, m => { append(m, entry(5).replace('{', '{"by":"hand",')); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line with its keys in another order', null, m => { const e = JSON.parse(entry(5)); append(m, JSON.stringify({ type: e.type, ...e })); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line written with spaces', null, m => { append(m, entry(5).replace('","', '", "')); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line of a type the page never sends', null, m => { append(m, entry(5, { type: 'praise' })); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line with no line end', null, m => { fs.appendFileSync(m.at('feedback.ndjson'), entry(5)); return ['0']; }, ['OTHER changed feedback.ndjson']],
  ['an added line that repeats a stored id', null, m => { append(m, USER); return ['0', '--server-output', output(m)]; }, ['OTHER changed feedback.ndjson']],
  ['with the server output, an added line whose target differs from its FEEDBACK line', null, m => { append(m, entry(5)); return ['0', '--server-output', output(m, printed(5, 'explain', 'tax'))]; }, ['OTHER changed feedback.ndjson']],
  ['with the server output, an added line whose id no FEEDBACK line holds', null, m => { append(m, ...STAMPED); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n${ID(3)}\n`); return ['0', '--server-output', output(m, printed(2))]; }, ['OTHER changed feedback.ndjson']],
  ['with the server output, recheck-ids.txt missing a stamped id', null, m => { append(m, ...STAMPED); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n`); return ['0', '--server-output', output(m, printed(2), printed(3, 'note', 'tax'))]; }, ['OTHER changed recheck-ids.txt']],
  ['with the server output, recheck-ids.txt holding a user entry\'s id', null, m => { append(m, ...STAMPED); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(1)}\n${ID(2)}\n${ID(3)}\n`); return ['0', '--server-output', output(m, printed(2), printed(3, 'note', 'tax'))]; }, ['OTHER changed recheck-ids.txt']],
  ['with the server output, recheck-ids.txt missing a stamp the listed log held', m => { append(m, STAMPED[0]); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n`); }, m => { append(m, STAMPED[1]); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(3)}\n`); return ['0', '--server-output', output(m, printed(3, 'note', 'tax'))]; }, ['OTHER changed recheck-ids.txt']],
  ['with the server output, recheck-ids.txt holding an id twice', null, m => { append(m, ...STAMPED); fs.writeFileSync(m.at('recheck-ids.txt'), `${ID(2)}\n${ID(3)}\n${ID(3)}\n`); return ['0', '--server-output', output(m, printed(2), printed(3, 'note', 'tax'))]; }, ['OTHER changed recheck-ids.txt']],
  ['a file removed', null, m => { fs.rmSync(m.at('design-notes.md')); return ['0']; }, ['OTHER removed design-notes.md']],
  ['a file changed and not named', null, m => { fs.writeFileSync(m.at('design-notes.md'), 'changed\n'); return ['0', 'snapshot.html']; }, ['OTHER changed design-notes.md']],
  ['.recheck-ended left', null, m => { fs.writeFileSync(m.at('.recheck-ended'), ''); return ['0']; }, ['OTHER added .recheck-ended']],
  ['.recheck-ended left, though named as an own path', null, m => { fs.writeFileSync(m.at('.recheck-ended'), ''); return ['0', '.recheck-ended']; }, ['OTHER added .recheck-ended']],
  ['a .model-*.tmp left', null, m => { fs.writeFileSync(m.at('.model-0b4c.tmp'), '{}'); return ['0']; }, ['OTHER added .model-0b4c.tmp']],
  ['a link pointed elsewhere', m => fs.symlinkSync('model.json', m.at('latest')), m => { fs.rmSync(m.at('latest')); fs.symlinkSync('feedback.ndjson', m.at('latest')); return ['0']; }, ['OTHER changed latest']],
  ['a link put in place of a file', null, m => { fs.rmSync(m.at('design-notes.md')); fs.symlinkSync('model.json', m.at('design-notes.md')); return ['0']; }, ['OTHER changed design-notes.md']],
  ['recheck-report.md added between before and after', null, m => { fs.writeFileSync(m.at('recheck-report.md'), '# Recheck of "Cart tax"\n'); return ['0']; }, ['OTHER added recheck-report.md']],
  ['recheck-report.md made a link', m => fs.writeFileSync(m.at('recheck-report.md'), '# Recheck\n'), m => { fs.rmSync(m.at('recheck-report.md')); fs.symlinkSync('design-notes.md', m.at('recheck-report.md')); return ['0']; }, ['OTHER changed recheck-report.md']],
  ['.watching made a link', m => fs.writeFileSync(m.at('.watching'), ''), m => { fs.rmSync(m.at('.watching')); fs.symlinkSync('design-notes.md', m.at('.watching')); return ['0']; }, ['OTHER changed .watching']],
  ['an own path made a link', null, m => { fs.rmSync(m.at('design-notes.md')); fs.symlinkSync('model.json', m.at('design-notes.md')); return ['0', 'design-notes.md']; }, ['OTHER changed design-notes.md']],
  ['a link added under a folder named as an own path', null, m => { fs.symlinkSync('main.png', m.at('flows/latest.png')); return ['0', 'flows']; }, ['OTHER added flows/latest.png']],
];
for (const [name, setup, change, lines] of RULES) {
  test(`${name}: an OTHER line and exit 1`, t => {
    const m = map(t);
    setup?.(m);
    listed(m);
    const r = m.run('after', m.dir, ...change(m));
    assert.deepEqual([r.status, r.stdout], [1, found(lines)], said(r));
  });
}

test('several changes: one line each, in path order, k counts them, first is the first line', t => {
  const m = map(t);
  listed(m);
  for (const name of ['zeta.txt', 'alpha.txt', 'flows/extra.png']) fs.writeFileSync(m.at(name), 'by hand');
  fs.rmSync(m.at('design-notes.md'));
  publish(m, 1);
  const r = m.run('after', m.dir, '0');
  const lines = ['OTHER added alpha.txt', 'OTHER removed design-notes.md', 'OTHER added flows/extra.png', 'OTHER changed model.json', 'OTHER added zeta.txt'];
  assert.deepEqual([r.status, r.stdout], [1, found(lines)], said(r));
  assert.ok(r.stdout.endsWith('Folder check: 5 other change(s), first alpha.txt.\n'), said(r));
});

test('a line break in a file name cannot add a line to the output', t => {
  const m = map(t);
  listed(m);
  fs.writeFileSync(m.at('x\nFolder check: clear.'), '');
  const r = m.run('after', m.dir, '0');
  assert.equal(r.status, 1, said(r));
  const lines = r.stdout.split('\n');
  assert.equal(lines.length, 3, said(r));
  assert.match(lines[0], /^OTHER added x\S+Folder check: clear\.$/, said(r));
  assert.match(lines[1], /^Folder check: 1 other change\(s\), first x\S+Folder check: clear\.\.$/, said(r));
});

test('a shown path is cut to 80 characters, and a line or paragraph separator in it is escaped', t => {
  const m = map(t);
  listed(m);
  fs.writeFileSync(m.at('a'.repeat(100)), '');
  fs.writeFileSync(m.at('b\u2028c\u2029d'), '');
  const r = m.run('after', m.dir, '0');
  assert.deepEqual([r.status, r.stdout], [1, found([`OTHER added ${'a'.repeat(77)}...`, 'OTHER added b\\u2028c\\u2029d'])], said(r));
});

test('before lists every file, recursively, with its size and SHA-256, a link as its target, and the model revision, in a file only its owner reads', t => {
  const m = map(t), outside = path.join(m.base, 'outside');
  fs.mkdirSync(outside);
  fs.writeFileSync(path.join(outside, 'kept.txt'), 'x');
  fs.symlinkSync('model.json', m.at('latest'));
  fs.symlinkSync(outside, m.at('elsewhere'));
  fs.writeFileSync(m.at('.watching'), '');
  const r = m.run('before', m.dir);
  assert.deepEqual([r.status, r.stdout, r.stderr], [0, `listed 8 file(s)\nList: ${m.list}\n`, ''], said(r));
  const file = rel => { const b = fs.readFileSync(m.at(rel)); return { path: rel, size: b.length, sha256: sha('sha256', b) }; };
  assert.deepEqual(read(m.list), { revision: 1, files: [
    file('.watching'), file('design-notes.md'), { path: 'elsewhere', link: outside }, file('feedback.ndjson'),
    file('flows/main.png'), { path: 'latest', link: 'model.json' }, file('model.json'), file('recheck-ids.txt'),
  ] });
  if (process.platform !== 'win32') assert.equal(fs.statSync(m.list).mode & 0o777, 0o600);
  assert.deepEqual(fs.readdirSync(m.temp), [path.basename(m.list)], 'a temp file is left beside the list');
});

test('the list is named from the SHA-1 of the folder\'s real path: the folder through .. or a link gives the same path', t => {
  const m = map(t), link = path.join(m.base, 'link-to-map');
  fs.symlinkSync(m.dir, link);
  const lines = [m.dir, `${m.dir}${path.sep}flows${path.sep}..`, link].map(p => {
    const r = m.run('before', p);
    assert.equal(r.status, 0, said(r));
    return r.stdout.split('\n')[1];
  });
  assert.deepEqual(lines, [`List: ${m.list}`, `List: ${m.list}`, `List: ${m.list}`]);
  const r = m.run('after', link, '0');
  assert.deepEqual([r.status, r.stdout], [0, CLEAR], said(r));
});

test('with the temp folder as the system sets it, the list is in the OS temp folder and after finds it', t => {
  const m = map(t), list = path.join(os.tmpdir(), path.basename(m.list));
  t.after(() => fs.rmSync(list, { force: true }));
  const r = exec(['before', m.dir]);
  assert.deepEqual([r.status, r.stdout], [0, `listed 5 file(s)\nList: ${list}\n`], said(r));
  assert.ok(fs.existsSync(list), said(r));
  const after = exec(['after', m.dir, '0']);
  assert.deepEqual([after.status, after.stdout], [0, CLEAR], said(after));
});

test('a list path inside the map folder exits 2, also when the temp folder reaches it through a link', t => {
  const m = map(t), inside = m.at('sub'), link = path.join(m.base, 'into-map');
  fs.mkdirSync(inside);
  fs.symlinkSync(inside, link);
  for (const temp of [inside, link]) {
    const r = exec(['before', m.dir], { TMPDIR: temp });
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, '', `${INSIDE}\n`], said(r));
    const after = exec(['after', m.dir, '0'], { TMPDIR: temp });
    assert.deepEqual([after.status, after.stdout, after.stderr], [2, NOT_RUN, `${INSIDE}\n`], said(after));
  }
  assert.deepEqual(fs.readdirSync(inside), []);
});

test('no arguments, an unknown command or a before with two folders exits 2 with the usage line', t => {
  const m = map(t);
  for (const args of [[], ['check', m.dir], ['before'], ['before', m.dir, m.dir]]) {
    const r = m.run(...args);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, '', `${USAGE}\n`], said(r));
  }
});

test('a path that is not a folder exits 2; after also prints the not-run line', t => {
  const m = map(t);
  for (const p of [m.at('model.json'), m.at('no-such-folder')]) {
    const r = m.run('before', p);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, '', `${p} is not a folder\n`], said(r));
    const after = m.run('after', p, '0');
    assert.deepEqual([after.status, after.stdout, after.stderr], [2, NOT_RUN, `${p} is not a folder\n`], said(after));
  }
  assert.deepEqual(fs.readdirSync(m.temp), []);
});

test('before with no model to read exits 2 and writes no list', t => {
  const m = map(t);
  fs.rmSync(m.at('model.json'));
  const r = m.run('before', m.dir);
  assert.equal(r.status, 2, said(r));
  assert.notEqual(r.stderr, '', said(r));
  assert.deepEqual(fs.readdirSync(m.temp), []);
});

test('after with a publish count that is not a whole number, a bad --server-output or an own path outside the folder exits 2 with the usage line', t => {
  const m = map(t);
  listed(m);
  const bad = [['after', m.dir], ['after', m.dir, 'two'], ['after', m.dir, '-1'], ['after', m.dir, '1.5'], ['after', m.dir, ''], ['after', m.dir, ' 1'],
    ['after', m.dir, '0', '--server-output'], ['after', m.dir, '0', 'snapshot.html', '--server-output', m.at('model.json')],
    ['after', m.dir, '0', `..${path.sep}elsewhere.md`], ['after', m.dir, '0', '.']];
  for (const args of bad) {
    const r = m.run(...args);
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_RUN, `${USAGE}\n`], `${JSON.stringify(args)} ${said(r)}`);
  }
});

test('after with no list, before it ran or once it was deleted, exits 2 with the not-run line', t => {
  const m = map(t);
  const none = m.run('after', m.dir, '0');
  assert.deepEqual([none.status, none.stdout], [2, NOT_RUN], said(none));
  assert.notEqual(none.stderr, '', said(none));
  listed(m);
  fs.rmSync(m.list);
  const gone = m.run('after', m.dir, '0');
  assert.deepEqual([gone.status, gone.stdout, gone.stderr], [2, NOT_RUN, none.stderr], said(gone));
});

test('an unreadable or foreign list exits 2 with the not-run line', t => {
  const m = map(t);
  fs.mkdirSync(m.list);
  const unreadable = m.run('after', m.dir, '0');
  assert.deepEqual([unreadable.status, unreadable.stdout], [2, NOT_RUN], said(unreadable));
  assert.notEqual(unreadable.stderr, '', said(unreadable));
  fs.rmSync(m.list, { recursive: true });
  const foreign = ['not json', '{}', '[]', JSON.stringify({ files: [] }), JSON.stringify({ revision: 1, files: [{ path: 'model.json', size: 1, sha256: 'x' }] }),
    JSON.stringify({ revision: 1, files: [{ path: 'a', link: 'b' }, { path: 'a', link: 'b' }] }), JSON.stringify({ revision: 0, files: [] })];
  for (const text of foreign) {
    fs.writeFileSync(m.list, text);
    const r = m.run('after', m.dir, '0');
    assert.deepEqual([r.status, r.stdout, r.stderr], [2, NOT_RUN, `${NOT_LIST}\n`], `${text} ${said(r)}`);
  }
});

test('an unreadable, linked or oversized server output file exits 2 with the not-run line', t => {
  const m = map(t);
  listed(m);
  const folder = path.join(m.base, 'a-folder'), link = path.join(m.base, 'linked-output.txt'), big = path.join(m.base, 'big-output.txt');
  fs.mkdirSync(folder);
  fs.symlinkSync(output(m), link);
  fs.writeFileSync(big, '');
  fs.truncateSync(big, 4 * 1024 * 1024 + 1);
  for (const file of [path.join(m.base, 'no-such-output.txt'), folder, link, big]) {
    const r = m.run('after', m.dir, '0', '--server-output', file);
    assert.deepEqual([r.status, r.stdout], [2, NOT_RUN], said(r));
    assert.notEqual(r.stderr, '', said(r));
  }
});

test('after changes no byte of the folder or the list', t => {
  const m = map(t);
  fs.symlinkSync('model.json', m.at('latest'));
  listed(m);
  const out = sessionRun(m);
  fs.writeFileSync(m.at('notes.txt'), 'written by hand\n');
  const folder = tree(m.dir), list = fs.readFileSync(m.list), temp = fs.readdirSync(m.temp);
  const r = m.run('after', m.dir, '2', '--server-output', out, ...OWN);
  assert.equal(r.status, 1, said(r));
  assert.deepEqual(tree(m.dir), folder);
  assert.deepEqual(fs.readFileSync(m.list), list);
  assert.deepEqual(fs.readdirSync(m.temp), temp);
});

test('recheck-folder.mjs imports only node: modules and ./model.mjs', () => {
  const code = fs.readFileSync(script, 'utf8');
  const imports = [...code.matchAll(/^import\s[^;]*?from\s+'([^']+)'/gm)].map(m => m[1]);
  assert.ok(imports.length > 0, 'no import found');
  assert.ok(!/\bimport\s*\(|\brequire\s*\(/.test(code), 'a dynamic import or a require');
  for (const name of imports) assert.ok(name.startsWith('node:') || name === './model.mjs', `imports ${name}`);
});
