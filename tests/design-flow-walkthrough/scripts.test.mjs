import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import * as model from '../../skills/design-flow-walkthrough/live/model.mjs';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = name => path.join(skill, 'live', name);
const example = path.join(skill, 'references/example-model.json');
const oldMap = path.join(import.meta.dirname, 'fixtures/old-map/model.json');
const POINTER = 'See references/model.md, changeDetail.';
const STALE = 'Model changed since the draft was prepared; rebase on the latest model.';
const UNKNOWN_ID = 'Cannot acknowledge an unknown feedback id.';
const BUSY = 'Model is being updated; showing the last loaded version.';
const MALFORMED = 'node cart_svc: change detail must be an object with a why and rows';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const stored = dir => path.join(dir, 'model.json');
const version = dir => model.snapshot(stored(dir)).version;
const countLine = file => `${model.missingDetail(read(file)).length} changed or proposed elements have no change detail; the next revision needs it`;
const run = (name, ...args) => spawnSync(process.execPath, [script(name), ...args], { encoding: 'utf8', timeout: 120000 });
// One line, so a failure can be read from the workflow's log.
const said = r => `actual ${JSON.stringify({ status: r.status, stdout: r.stdout, stderr: r.stderr })}`;

function folder(t, source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scripts-'));
  // A browser's helpers can still write into its profile for a moment after it exits.
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
  fs.copyFileSync(source, stored(dir));
  return dir;
}

// old-map with a detail that is not an object, which the read level refuses too.
function malformed() {
  const m = read(oldMap);
  m.nodes.find(n => n.id === 'cart_svc').changeDetail = 'tax per item';
  return JSON.stringify(m);
}

function strictFaults(file) {
  try { model.validate(read(file), { strict: true }); } catch (e) { return e.message.split('\n'); }
  return [];
}

test('snapshot.mjs writes a copy of old-map and prints how many elements have no detail', t => {
  const dir = folder(t, oldMap), out = path.join(dir, 'copy.html');
  const r = run('snapshot.mjs', dir, out);
  assert.equal(r.status, 0, said(r));
  assert.equal(r.stdout, `wrote ${out} (revision 1)\n${countLine(oldMap)}\n`, said(r));
  assert.ok(fs.readFileSync(out, 'utf8').startsWith('<title>Cart tax</title>'), 'the copy does not start with its title');
});

test('snapshot.mjs prints no count line for the example', t => {
  const dir = folder(t, example), out = path.join(dir, 'copy.html');
  const r = run('snapshot.mjs', dir, out);
  assert.equal(r.status, 0, said(r));
  assert.equal(r.stdout, `wrote ${out} (revision 1)\n`, said(r));
});

test('publish.mjs refuses a draft without detail: each fault names the draft, the pointer line is last', t => {
  const dir = folder(t, oldMap), before = fs.readFileSync(stored(dir), 'utf8');
  const r = run('publish.mjs', dir, oldMap, version(dir));
  assert.equal(r.status, 1, said(r));
  assert.equal(r.stderr, [...strictFaults(oldMap).map(l => `draft: ${l}`), POINTER].join('\n') + '\n', said(r));
  assert.equal(fs.readFileSync(stored(dir), 'utf8'), before, 'a refused draft was stored');
});

test('publish.mjs publishes a draft with a detail on every flagged element', t => {
  const dir = folder(t, oldMap);
  const r = run('publish.mjs', dir, example, version(dir));
  assert.equal(r.status, 0, said(r));
  assert.equal(r.stdout, 'Published revision 2; 0 feedback item(s) acknowledged.\n', said(r));
  assert.equal(read(stored(dir)).revision, 2);
});

test('publish.mjs still refuses a stale draft and an unknown feedback id in the same words', t => {
  const dir = folder(t, oldMap), before = fs.readFileSync(stored(dir), 'utf8');
  const stale = run('publish.mjs', dir, example, '0'.repeat(64)), unknown = run('publish.mjs', dir, example, version(dir), 'no-such-id');
  assert.deepEqual([stale.status, stale.stderr], [1, `${STALE}\n`], said(stale));
  assert.deepEqual([unknown.status, unknown.stderr], [1, `${UNKNOWN_ID}\n`], said(unknown));
  assert.equal(fs.readFileSync(stored(dir), 'utf8'), before, 'a refused draft was stored');
});

test('publish.mjs names the current model when the stored one is faulty', t => {
  const dir = folder(t, oldMap);
  fs.writeFileSync(stored(dir), malformed());
  const r = run('publish.mjs', dir, example, '0'.repeat(64));
  assert.equal(r.status, 1, said(r));
  assert.equal(r.stderr, `current model: ${MALFORMED}\n`, said(r));
});

test('flow-mermaid.mjs reads old-map', t => {
  const r = run('flow-mermaid.mjs', folder(t, oldMap));
  assert.equal(r.status, 0, said(r));
  assert.match(r.stdout, /```mermaid\nflowchart LR\n/, said(r));
});

function serve(dir) {
  const s = { child: spawn(process.execPath, [script('server.mjs'), dir], { stdio: ['ignore', 'pipe', 'pipe'] }), out: '', err: '', closed: false };
  s.child.stdout.setEncoding('utf8').on('data', d => { s.out += d; });
  s.child.stderr.setEncoding('utf8').on('data', d => { s.err += d; });
  s.child.on('close', () => { s.closed = true; });
  return s;
}

// Every wait ends: a server that has closed prints no more, and one silent for 10 s is taken as hung.
async function until(s, ok, what) {
  const end = Date.now() + 10000;
  while (!ok()) {
    if (s.closed || Date.now() > end) throw Error(`no ${what}: actual ${JSON.stringify({ closed: s.closed, out: s.out, err: s.err })}`);
    await sleep(20);
  }
}

test('server.mjs prints the count line at start, and the faults of a damaged model in its 503 and once per change', async t => {
  const dir = folder(t, oldMap), good = fs.readFileSync(stored(dir), 'utf8'), bad = malformed(), count = countLine(oldMap);
  const s = serve(dir);
  const printed = () => s.err.split('\n').filter(l => l === `Cannot read model: ${MALFORMED}`).length;
  try {
    await until(s, () => /^REVIEW_URL \S+\n/.test(s.out), 'REVIEW_URL line');
    const page = new URL(s.out.match(/^REVIEW_URL (\S+)\n/)[1]);
    const ask = async () => {
      const res = await fetch(new URL(`/api/state${page.search}`, page), { signal: AbortSignal.timeout(10000) });
      return { status: res.status, body: await res.json() };
    };
    await until(s, () => s.out.split('\n')[3] === count, 'count line after the FEEDBACK line');
    assert.equal((await ask()).status, 200);

    fs.writeFileSync(stored(dir), bad);
    assert.deepEqual(await ask(), { status: 503, body: { error: BUSY, faults: MALFORMED } });
    await ask();
    await ask();
    await until(s, () => printed() > 0, 'faults on stderr');
    assert.equal(printed(), 1, `actual ${JSON.stringify(s.err)}`);

    fs.writeFileSync(stored(dir), good);
    assert.equal((await ask()).status, 200);
    fs.writeFileSync(stored(dir), bad);
    assert.equal((await ask()).status, 503);
    await until(s, () => printed() > 1, 'faults on stderr after the model was restored and damaged again');
  } finally { s.child.kill(); }
  // The channels are separate, so the count is final only when the server has closed.
  await until(s, () => s.closed, 'end of the server');
  assert.equal(printed(), 2, `actual ${JSON.stringify(s.err)}`);
});

// The script's own lists and order: CHROME_PATH, the macOS paths, then the names on the PATH.
function browser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const text = fs.readFileSync(script('flow-images.mjs'), 'utf8');
  const list = name => [...text.match(new RegExp(`const ${name} = \\[(.*?)\\]`))[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  const mac = list('MacBrowsers'), names = list('PathBrowsers');
  assert.ok(mac.length && names.length, 'flow-images.mjs names no browsers');
  return mac.find(p => fs.existsSync(p)) ?? names.map(n => spawnSync('which', [n], { encoding: 'utf8' })).find(r => r.status === 0)?.stdout.trim();
}

test('flow-images.mjs writes one picture per flow of the example', t => {
  // On the workflow's runner a missing browser is a fault of the run, so the case fails there.
  const none = why => (process.env.CI ? assert.fail(why) : t.skip(why));
  const bin = browser();
  if (!bin) return none('no Chrome or Chromium found');
  const dir = folder(t, example);
  const probe = spawnSync(bin, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(dir, 'profile')}`, '--dump-dom', 'about:blank'], { encoding: 'utf8', timeout: 30000 });
  if (probe.status !== 0) return none(`${bin} did not run headless: ${probe.error?.message ?? `exit ${probe.status}, signal ${probe.signal}`}`);
  const r = run('flow-images.mjs', dir);
  assert.equal(r.status, 0, said(r));
  assert.deepEqual(fs.readdirSync(path.join(dir, 'flows')).sort(), read(example).flows.map(f => `${f.id}.png`).sort(), said(r));
});
