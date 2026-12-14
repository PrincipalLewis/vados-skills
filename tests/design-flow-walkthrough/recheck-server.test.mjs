import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { readFeedback, snapshot } from '../../skills/design-flow-walkthrough/live/model.mjs';

const skill = path.join(import.meta.dirname, '../../skills/design-flow-walkthrough');
const script = name => path.join(skill, 'live', name);
const example = path.join(skill, 'references/example-model.json');
const W21 = "Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.";
const W34 = "Not sent: the recheck reader's address takes at most 400 entries.";
const W27 = type => `REFUSED ${type} from the reader's address`;
const W26 = /^READER_URL http:\/\/127\.0\.0\.1:(\d+)\/\?token=(recheck-[A-Za-z0-9_-]{32})$/;
const USER_LINE = /^REVIEW_URL http:\/\/127\.0\.0\.1:(\d+)\/\?token=([A-Za-z0-9_-]{32})$/;
const END_MARK = '.recheck-ended';
const KEYS = ['id', 'createdAt', 'type', 'targetType', 'targetId', 'flowId', 'stepId', 'version', 'revision'];
const INVALID_SESSION = { status: 403, body: { error: 'Invalid session' } };

const logPath = dir => path.join(dir, 'feedback.ndjson');
const idsPath = dir => path.join(dir, 'recheck-ids.txt');
const text = file => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null);
const pick = r => ({ status: r.status, body: r.body });

function folder(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'recheck-server-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
  fs.copyFileSync(example, path.join(dir, 'model.json'));
  return dir;
}

// A request on the cart example, against the model as it is stored now.
const entry = (dir, type, targetType, targetId, extra = {}) =>
  ({ type, targetType, targetId, flowId: 'main', stepId: 's1', version: snapshot(path.join(dir, 'model.json')).version, ...extra });

function serve(t, dir) {
  const s = { child: spawn(process.execPath, [script('server.mjs'), dir], { stdio: ['ignore', 'pipe', 'pipe'] }), out: '', err: '', closed: false };
  s.child.stdout.setEncoding('utf8').on('data', d => { s.out += d; });
  s.child.stderr.setEncoding('utf8').on('data', d => { s.err += d; });
  s.child.on('close', () => { s.closed = true; });
  t.after(() => s.child.kill());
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

// The channels are separate, so the output is final only when the server has closed.
async function stop(s) {
  s.child.kill();
  await until(s, () => s.closed, 'end of the server');
}

async function start(t, dir) {
  const s = serve(t, dir);
  await until(s, () => s.out.split('\n').length > 4, 'the four start lines');
  const [first, second] = s.out.split('\n'), user = USER_LINE.exec(first), reader = W26.exec(second);
  assert.ok(user && reader, `actual ${JSON.stringify(s.out)}`);
  return { s, user: { port: Number(user[1]), token: user[2] }, reader: { port: Number(reader[1]), token: reader[2] } };
}

// node:http, so the Host and Origin headers go out as written.
function request(port, { method = 'GET', at = '/', token, headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const where = token === undefined ? at : `${at}?token=${encodeURIComponent(token)}`;
    const req = http.request({ host: '127.0.0.1', port, method, path: where, headers, timeout: 10000 }, res => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', c => { data += c; });
      res.on('end', () => {
        let json; try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, text: data, body: json });
      });
    });
    req.on('timeout', () => req.destroy(Error(`no answer in 10 s: ${method} ${port}${at}`)));
    req.on('error', reject);
    req.end(body === undefined ? undefined : JSON.stringify(body));
  });
}
const get = (listener, at) => request(listener.port, { at, token: listener.token });
const post = (listener, body, headers) => request(listener.port, { method: 'POST', at: '/api/feedback', token: listener.token, body, headers });

// Output lines after the start lines, other than one per stored entry.
const said = s => s.out.split('\n').slice(4).filter(l => l && !l.startsWith('FEEDBACK '));

test('W26: line 2 is the reader address on a port of its own, and both listeners answer once the start lines print', async t => {
  const dir = folder(t), s = serve(t, dir);
  await until(s, () => s.out.split('\n').length > 4, 'the four start lines');
  const [first, second] = s.out.split('\n'), user = USER_LINE.exec(first), reader = W26.exec(second);
  assert.ok(user, `line 1: ${JSON.stringify(first)}`);
  assert.ok(reader, `line 2: ${JSON.stringify(second)}`);
  assert.notEqual(reader[1], user[1], 'the reader address uses the user port');
  assert.equal(reader[2].length, 'recheck-'.length + 32);
  for (const [port, token] of [[user[1], user[2]], [reader[1], reader[2]]]) {
    const r = await request(Number(port), { at: '/api/state', token });
    assert.equal(r.status, 200, r.text);
  }
  assert.deepEqual(s.out.split('\n').slice(2, 4), [`MODEL ${path.join(dir, 'model.json')}`, `FEEDBACK ${logPath(dir)}`]);
  await stop(s);
});

test('server.mjs imports only node: modules and ./model.mjs, and the files it names are in the skill folder', () => {
  const code = fs.readFileSync(script('server.mjs'), 'utf8');
  const imports = [...code.matchAll(/^import\s[^;]*?from\s+'([^']+)'/gm)].map(m => m[1]);
  assert.ok(imports.length > 0, 'no import found');
  assert.ok(!/\bimport\s*\(|\brequire\s*\(/.test(code), 'a dynamic import or a require');
  for (const name of imports) assert.ok(name.startsWith('node:') || name === './model.mjs', `imports ${name}`);
  for (const [, name] of code.matchAll(/'([\w./-]+\.(?:mjs|html|md))'/g)) {
    const file = path.resolve(path.dirname(script('server.mjs')), name);
    assert.ok(file.startsWith(skill + path.sep) && fs.existsSync(file), `names ${name}`);
  }
});

test('TC-002: reader entries are stamped after revision and before text, whatever the body says; user entries never are', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  assert.equal(text(idsPath(dir)), null, 'the ids file was there before any reader entry');
  const sent = [
    [reader, entry(dir, 'explain', 'node', 'cart_svc', { text: '[recheck] Reason: a word. What does this box do?' })],
    [reader, entry(dir, 'explain', 'edge', 'calc')],
    [user, entry(dir, 'note', 'node', 'tax', { text: 'mine', sender: 'recheck' })],
    [reader, entry(dir, 'note', 'node', 'tax', { text: 'a question', sender: 'user' })],
    [user, entry(dir, 'explain', 'node', 'cart_svc')],
  ];
  const ids = [];
  for (const [listener, body] of sent) {
    const r = await post(listener, body);
    assert.equal(r.status, 201, r.text);
    ids.push(r.body.id);
  }
  const stored = readFeedback(logPath(dir));
  assert.deepEqual(stored.map(e => e.id), ids);
  assert.deepEqual(stored.map(e => Object.keys(e)), [[...KEYS, 'sender', 'text'], [...KEYS, 'sender'], [...KEYS, 'text'], [...KEYS, 'sender', 'text'], KEYS]);
  assert.deepEqual(stored.map(e => e.sender), ['recheck', 'recheck', undefined, 'recheck', undefined]);
  assert.equal(text(idsPath(dir)), `${ids[0]}\n${ids[1]}\n${ids[3]}\n`);
  assert.equal(fs.statSync(logPath(dir)).mode & 0o777, 0o600);
  await stop(s);
});

test('TC-002, W34: past 400 stamped entries the reader address answers 429 and stores and appends nothing', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  for (let i = 1; i <= 400; i++) {
    const r = await post(reader, entry(dir, 'explain', 'node', 'tax'));
    assert.equal(r.status, 201, `entry ${i}: ${r.text}`);
  }
  const log = text(logPath(dir)), ids = text(idsPath(dir));
  assert.equal(ids, readFeedback(logPath(dir)).map(e => `${e.id}\n`).join(''));
  assert.equal(ids.split('\n').length - 1, 400);
  for (const type of ['explain', 'note']) {
    assert.deepEqual(pick(await post(reader, entry(dir, type, 'node', 'tax', { text: 'one more' }))), { status: 429, body: { error: W34 } });
  }
  assert.equal(text(logPath(dir)), log, 'an entry past the backstop was stored');
  assert.equal(text(idsPath(dir)), ids, 'an id past the backstop was appended');
  assert.deepEqual(pick(await post(reader, entry(dir, 'challenge', 'node', 'tax', { text: 'one more' }))), { status: 403, body: { error: W21 } });
  assert.equal((await post(user, entry(dir, 'note', 'node', 'tax', { text: 'mine' }))).status, 201);
  assert.equal(text(idsPath(dir)), ids, 'a user entry appended an id');
  await stop(s);
  assert.deepEqual(said(s), [W27('challenge')], 'a 429 printed a line');
});

test('TC-003, W21, W27: the reader address refuses every type but explain and note, stores nothing and prints only the type, one line per refused press', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  const SENT = 'Plum-4417';
  const refused = [
    entry(dir, 'challenge', 'node', 'cart_svc', { text: `${SENT} this is wrong` }),
    entry(dir, 'choose', 'choice', 'entry', { optionId: 'on_read', text: `${SENT} pick this` }),
    entry(dir, `${SENT}-type`, 'node', 'tax', { text: `${SENT} what` }),
    null,
  ];
  for (const body of [...refused, ...refused]) assert.deepEqual(pick(await post(reader, body)), { status: 403, body: { error: W21 } }, JSON.stringify(body));
  const lines = [W27('challenge'), W27('choose'), W27('unknown type'), W27('unknown type')];
  await until(s, () => said(s).length === 8, 'eight refusal lines');
  assert.deepEqual(said(s), [...lines, ...lines]);

  // The model check still holds on the reader address: explain and note only on a box or an arrow.
  for (const body of [entry(dir, 'explain', 'choice', 'entry'), entry(dir, 'note', 'flow', 'main', { text: 'what is this flow' })]) {
    const r = await post(reader, body);
    assert.equal(r.status, 400, r.text);
  }
  assert.equal(text(logPath(dir)), '', 'a refused entry was stored');
  assert.equal(text(idsPath(dir)), null, 'a refused entry appended an id');

  for (const body of [entry(dir, 'challenge', 'node', 'cart_svc', { text: 'too slow' }), entry(dir, 'choose', 'choice', 'entry', { optionId: 'on_read' })]) {
    const r = await post(user, body);
    assert.equal(r.status, 201, r.text);
  }
  assert.deepEqual(pick(await post(user, entry(dir, 'bogus', 'node', 'tax', { text: 'x' }))), { status: 400, body: { error: 'Unknown feedback type' } });

  const file = path.join(dir, 'model.json'), m = JSON.parse(fs.readFileSync(file, 'utf8'));
  fs.writeFileSync(file, JSON.stringify({ ...m, closed: {} }, null, 2) + '\n');
  const log = text(logPath(dir));
  assert.deepEqual(pick(await post(reader, entry(dir, 'challenge', 'node', 'cart_svc', { text: `${SENT} closed` }))), { status: 403, body: { error: W21 } });
  assert.deepEqual(pick(await post(reader, entry(dir, 'explain', 'node', 'tax'))), { status: 409, body: { error: 'This review is closed.' } });
  assert.equal(text(logPath(dir)), log, 'an entry on a closed review was stored');
  await stop(s);
  assert.deepEqual(said(s), [...lines, ...lines, W27('challenge')]);
  assert.ok(!s.out.includes(SENT) && !s.err.includes(SENT), `the sent text was printed: ${JSON.stringify({ out: s.out, err: s.err })}`);
});

test('TC-004: each listener takes only its own token, the 127.0.0.1 host and its own origin, and both serve the same page and state', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  const note = () => entry(dir, 'note', 'node', 'tax', { text: 'x' });
  for (const [to, other] of [[reader, user], [user, reader]]) {
    assert.deepEqual(pick(await request(to.port, { at: '/api/state', token: other.token })), INVALID_SESSION);
    assert.deepEqual(pick(await request(to.port, { at: '/api/state', headers: { 'X-Review-Token': other.token } })), INVALID_SESSION);
    assert.deepEqual(pick(await request(to.port, { method: 'POST', at: '/api/feedback', token: other.token, body: note() })), INVALID_SESSION);
    const host = await request(to.port, { at: '/api/state', token: to.token, headers: { Host: `localhost:${to.port}` } });
    assert.deepEqual(pick(host), { status: 403, body: { error: 'Invalid host' } });
    for (const origin of ['http://example.com', `http://127.0.0.1:${other.port}`]) {
      assert.deepEqual(pick(await post(to, note(), { Origin: origin })), { status: 403, body: { error: 'Invalid origin' } }, origin);
    }
  }
  assert.equal(text(logPath(dir)), '', 'a refused request stored an entry');

  assert.equal((await post(reader, entry(dir, 'explain', 'node', 'tax'), { Origin: `http://127.0.0.1:${reader.port}` })).status, 201);
  assert.equal((await post(user, entry(dir, 'note', 'node', 'tax', { text: 'mine' }))).status, 201);
  const userPage = await get(user, '/'), readerPage = await get(reader, '/');
  assert.equal(userPage.status, 200);
  assert.equal(readerPage.status, 200);
  assert.equal(readerPage.text, userPage.text);
  assert.equal(userPage.text, fs.readFileSync(script('graph.html'), 'utf8'));
  const userState = await get(user, '/api/state'), readerState = await get(reader, '/api/state');
  assert.equal(userState.status, 200);
  assert.deepEqual(readerState.body, userState.body);
  assert.equal(userState.body.pending.length, 2);
  for (const p of userState.body.pending) assert.ok(!('sender' in p), `pending carries the stamp: ${JSON.stringify(p)}`);

  const long = n => entry(dir, 'note', 'node', 'tax', { text: 'a'.repeat(n) });
  assert.equal((await post(reader, long(4000))).status, 201);
  const log = text(logPath(dir));
  assert.deepEqual(pick(await post(reader, long(4001))), { status: 400, body: { error: 'Note is too long' } });
  assert.equal(text(logPath(dir)), log, 'a note of 4001 characters was stored');
  await stop(s);
});

test('TC-004: once the session writes the end mark, the server takes it and the reader address refuses everything; the user address works', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  assert.equal((await post(reader, entry(dir, 'explain', 'node', 'tax'))).status, 201);
  const log = text(logPath(dir)), ids = text(idsPath(dir)), mark = path.join(dir, END_MARK);
  fs.writeFileSync(mark, '');
  await until(s, () => !fs.existsSync(mark), 'the server taking the end mark with no request');
  assert.deepEqual(pick(await get(reader, '/')), INVALID_SESSION);
  assert.deepEqual(pick(await get(reader, '/api/state')), INVALID_SESSION);
  for (const type of ['explain', 'note', 'challenge']) {
    assert.deepEqual(pick(await post(reader, entry(dir, type, 'node', 'tax', { text: 'after the end' }))), INVALID_SESSION, type);
  }
  assert.equal(text(logPath(dir)), log, 'an entry after the end was stored');
  assert.equal(text(idsPath(dir)), ids, 'an id after the end was appended');
  assert.equal((await get(user, '/')).status, 200);
  assert.equal((await get(user, '/api/state')).status, 200);
  assert.equal((await post(user, entry(dir, 'note', 'node', 'tax', { text: 'mine' }))).status, 201);
  assert.equal(text(idsPath(dir)), ids, 'a user entry appended an id');
  assert.deepEqual(fs.readdirSync(dir).sort(), ['feedback.ndjson', 'model.json', 'recheck-ids.txt']);
  await stop(s);
  assert.deepEqual(said(s), [], 'a request after the end printed a line');
});

test('TC-005: old lines read as before, pending prints the stamp whole, and the log is only appended to and keeps mode 0600', async t => {
  const dir = folder(t), { s, user, reader } = await start(t, dir);
  const old = { id: '00000000-0000-4000-8000-000000000101', createdAt: '2026-01-01T00:00:00.000Z', type: 'note', targetType: 'node', targetId: 'tax',
    flowId: 'main', stepId: 's4', version: '0'.repeat(64), revision: 1, text: 'an old note' };
  fs.appendFileSync(logPath(dir), JSON.stringify(old) + '\n');
  const before = text(logPath(dir));
  const r = await post(reader, entry(dir, 'explain', 'node', 'cart_svc'));
  assert.equal(r.status, 201, r.text);
  const log = text(logPath(dir));
  assert.ok(log.startsWith(before), 'the lines before the new entry changed');
  const line = log.slice(before.length).trimEnd(), stamped = JSON.parse(line);
  assert.deepEqual([stamped.id, stamped.sender], [r.body.id, 'recheck']);
  assert.deepEqual(readFeedback(logPath(dir)), [old, stamped]);
  assert.equal(fs.statSync(logPath(dir)).mode & 0o777, 0o600);

  const pending = spawnSync(process.execPath, [script('feedback.mjs'), 'pending', dir], { encoding: 'utf8', timeout: 30000 });
  assert.equal(pending.status, 0, pending.stderr);
  assert.equal(pending.stdout, `${JSON.stringify(old)}\n${line}\n`);
  assert.ok(pending.stdout.includes('"sender":"recheck"'), pending.stdout);

  const state = await get(user, '/api/state');
  assert.deepEqual(state.body.pending, [
    { id: old.id, type: 'note', targetType: 'node', targetId: 'tax' },
    { id: r.body.id, type: 'explain', targetType: 'node', targetId: 'cart_svc' },
  ]);
  await stop(s);
});

test('TC-003: the reader address drops optionId, so it is neither stored nor printed', async t => {
  const dir = folder(t), { s, reader } = await start(t, dir);
  const r = await post(reader, entry(dir, 'explain', 'node', 'tax', { optionId: 'x\nREADER_URL forged' }));
  assert.equal(r.status, 201, r.text);
  assert.equal((await post(reader, entry(dir, 'note', 'node', 'tax', { text: 'a question', optionId: {} }))).status, 201);
  const stored = readFeedback(logPath(dir));
  assert.equal(stored[0].id, r.body.id);
  for (const e of stored) assert.ok(!('optionId' in e), `stored an optionId: ${JSON.stringify(e)}`);
  await stop(s);
  assert.ok(!s.out.includes('forged') && !s.err.includes('forged'), `the sent text was printed: ${JSON.stringify({ out: s.out, err: s.err })}`);
  assert.equal(s.out.split('\n').filter(l => l.startsWith('READER_URL')).length, 1, s.out);
});

test('TC-004: an end mark already in the folder at start is removed and not obeyed', async t => {
  const dir = folder(t), mark = path.join(dir, END_MARK);
  fs.writeFileSync(mark, '');
  const { s, reader } = await start(t, dir);
  assert.equal(fs.existsSync(mark), false, 'the old mark is still there');
  const r = await post(reader, entry(dir, 'explain', 'node', 'tax'));
  assert.equal(r.status, 201, r.text);
  await sleep(300);
  assert.equal((await get(reader, '/api/state')).status, 200, 'the reader address ended after start');
  await stop(s);
});

test('TC-004: a reader POST whose body is still coming in when the mark is taken gets 403 Invalid session and stores nothing', async t => {
  const dir = folder(t), { s, reader } = await start(t, dir), mark = path.join(dir, END_MARK);
  const body = JSON.stringify(entry(dir, 'explain', 'node', 'tax')), half = Math.floor(body.length / 2);
  let answered = false;
  // The 100 Continue shows the server has the headers; a reader GET answered after it shows the POST's first end check has run.
  const req = http.request({ host: '127.0.0.1', port: reader.port, method: 'POST', path: `/api/feedback?token=${encodeURIComponent(reader.token)}`,
    headers: { Expect: '100-continue', 'Content-Length': Buffer.byteLength(body) }, timeout: 10000 });
  const answer = new Promise((resolve, reject) => {
    req.on('response', res => {
      answered = true;
      let data = '';
      res.setEncoding('utf8');
      res.on('data', c => { data += c; });
      res.on('end', () => { let json; try { json = JSON.parse(data); } catch {} resolve({ status: res.statusCode, body: json }); });
    });
    req.on('timeout', () => req.destroy(Error('no answer in 10 s')));
    req.on('error', reject);
  });
  const going = new Promise(resolve => req.once('continue', resolve));
  req.flushHeaders();
  await going;
  req.write(body.slice(0, half));
  assert.equal((await get(reader, '/api/state')).status, 200);
  fs.writeFileSync(mark, '');
  await until(s, () => !fs.existsSync(mark), 'the server taking the end mark');
  assert.equal(answered, false, 'the server answered before the body was in');
  req.end(body.slice(half));
  assert.deepEqual(await answer, INVALID_SESSION);
  assert.equal(text(logPath(dir)), '', 'an entry was stored');
  assert.equal(text(idsPath(dir)), null, 'an id was appended');
  await stop(s);
  assert.deepEqual(said(s), [], 'a line was printed');
});

test('TC-002: a recheck-ids.txt that is a symlink is not written through; the entry is stored and the failure goes to stderr', { skip: process.platform === 'win32' && 'symlinks need rights on Windows' }, async t => {
  const dir = folder(t), away = fs.mkdtempSync(path.join(os.tmpdir(), 'recheck-away-'));
  t.after(() => fs.rmSync(away, { recursive: true, force: true }));
  const target = path.join(away, 'target.txt');
  fs.writeFileSync(target, '');
  fs.symlinkSync(target, idsPath(dir));
  const { s, reader } = await start(t, dir);
  const r = await post(reader, entry(dir, 'explain', 'node', 'tax'));
  assert.equal(r.status, 201, r.text);
  assert.deepEqual(readFeedback(logPath(dir)).map(e => e.id), [r.body.id]);
  assert.equal(fs.readFileSync(target, 'utf8'), '', 'the id was written through the symlink');
  assert.ok(fs.lstatSync(idsPath(dir)).isSymbolicLink());
  await stop(s);
  assert.ok(s.err.includes(`Cannot append to ${idsPath(dir)}`), s.err);
});
