#!/usr/bin/env node
// Local-only review channel. The page submits feedback events; only the agent edits model.json.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {snapshot as readSnapshot, readFeedback, missingDetail, missingLine, FEEDBACK_TYPES} from './model.mjs';

const dir = process.argv[2] && path.resolve(process.argv[2]);
if (!dir) { console.error('Usage: node server.mjs <review-folder> [port]'); process.exit(2); }
const port = process.argv[3] === undefined ? 0 : Number(process.argv[3]);
if (!Number.isInteger(port) || port < 0 || port > 65535) { console.error('Invalid port'); process.exit(2); }
const modelPath = path.join(dir, 'model.json'), feedbackPath = path.join(dir, 'feedback.ndjson'), watchPath = path.join(dir, '.watching');
const idsPath = path.join(dir, 'recheck-ids.txt'), endPath = path.join(dir, '.recheck-ended');
const htmlPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'graph.html');
const token = crypto.randomBytes(24).toString('base64url'), readerToken = `recheck-${crypto.randomBytes(24).toString('base64url')}`;
const READER_TYPES = ['explain', 'note'], READER_LIMIT = 400;
const NOT_SENT = "Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.";
// The reader's task names no number, so it never plans around a limit; this stops only a runaway reader.
const FULL = "Not sent: the recheck reader's address takes no more entries.";
const CSP = "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'";

function send(res, code, data, type = 'application/json; charset=utf-8') {
  res.writeHead(code, {'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': CSP});
  res.end(type.startsWith('application/json') ? JSON.stringify(data) : data);
}
const snapshot = () => readSnapshot(modelPath);
// feedback.mjs watch touches .watching every few seconds while Claude is watching.
const watching = () => { try { return Date.now() - fs.statSync(watchPath).mtimeMs < 8000; } catch { return false; } };
function pending(model) {
  const done = new Set(model.acknowledgedFeedback);
  return readFeedback(feedbackPath).filter(f => !done.has(f.id)).map(({id, type, targetType, targetId, optionId}) => ({id, type, targetType, targetId, optionId}));
}
// The page asks every 1.5 s, so a faulty model is printed once per change of the file, not once per request.
let printed;
function report(e) {
  let changed; try { changed = fs.statSync(modelPath).mtimeMs; } catch {}
  const key = `${changed} ${e.message}`;
  if (key !== printed) { printed = key; console.error(`Cannot read model: ${e.message}`); }
}

// Checks a feedback event against the model the user was looking at. Returns an error string or null.
function check(d, model) {
  if (!FEEDBACK_TYPES.includes(d.type)) return 'Unknown feedback type';
  for (const k of ['version', 'flowId', 'stepId', 'targetType', 'targetId']) if (typeof d[k] !== 'string') return 'Review context is missing';
  if (d.text !== undefined && (typeof d.text !== 'string' || d.text.length > 4000)) return 'Note is too long';
  if (d.optionId !== undefined && typeof d.optionId !== 'string') return 'Invalid option';
  const flow = model.flows.find(f => f.id === d.flowId);
  if (!flow || !flow.steps.some(s => s.id === d.stepId)) return 'The selected step is no longer present';
  const hasText = typeof d.text === 'string' && d.text.trim().length > 0;
  if (d.type === 'choose') {
    const c = (model.choices ?? []).find(c => c.id === d.targetId);
    if (d.targetType !== 'choice' || !c || !c.options.some(o => o.id === d.optionId)) return 'The selected option is no longer present';
    return null;
  }
  const list = d.targetType === 'node' ? model.nodes : d.targetType === 'edge' ? model.edges : null;
  const target = list?.find(x => x.id === d.targetId);
  if (!target) return 'The selected component or connection is no longer present';
  if (d.type === 'explain') return null;
  if (d.type === 'note') return hasText ? null : 'Write a note before sending';
  if (d.optionId !== undefined && !(target.alternatives ?? []).some(a => a.id === d.optionId)) return 'The selected alternative is no longer present';
  return d.optionId !== undefined || hasText ? null : 'Pick an alternative or describe what should change';
}

// The session ends the recheck by writing the mark; it is taken once and removed, so the folder keeps only its own files.
let stamped = 0, ended = false;
function readerEnded() {
  if (!ended && fs.existsSync(endPath)) { ended = true; try { fs.rmSync(endPath, {force: true}); } catch (e) { console.error(`Cannot remove ${endPath}: ${e.message}`); } }
  return ended;
}
// Same length, then constant time; null or a missing header is a refusal.
function tokenIs(sent, own) {
  if (typeof sent !== 'string') return false;
  const a = Buffer.from(sent), b = Buffer.from(own);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
// O_NOFOLLOW: a planted symlink makes the append fail instead of writing through it.
function appendId(id) {
  const {O_WRONLY, O_APPEND, O_CREAT, O_NOFOLLOW} = fs.constants;
  const fd = fs.openSync(idsPath, O_WRONLY | O_APPEND | O_CREAT | O_NOFOLLOW, 0o600);
  try { fs.writeSync(fd, `${id}\n`); } finally { fs.closeSync(fd); }
}

let missing;
try { missing = missingDetail(snapshot().model).length; } catch (e) { console.error(`Cannot read model: ${e.message}`); process.exit(1); }
fs.closeSync(fs.openSync(feedbackPath, 'a', 0o600)); // so a watcher has a file to follow
// A mark from an earlier run would end this run's reader at once; rmSync removes a symlink itself.
try { fs.rmSync(endPath, {force: true}); } catch (e) { console.error(`Cannot remove ${endPath}: ${e.message}`); }

// One handler for both listeners; which one is known from the server the socket belongs to, never from a header.
const handler = reader => async (req, res) => { try {
  const url = new URL(req.url, 'http://127.0.0.1');
  const host = req.headers.host || '', own = reader ? readerToken : token;
  if (!/^127\.0\.0\.1:\d+$/.test(host)) { send(res, 403, {error: 'Invalid host'}); return; }
  if (!tokenIs(url.searchParams.get('token'), own) && !tokenIs(req.headers['x-review-token'], own)) { send(res, 403, {error: 'Invalid session'}); return; }
  if (reader && readerEnded()) { send(res, 403, {error: 'Invalid session'}); return; }
  if (req.method === 'GET' && url.pathname === '/') { send(res, 200, fs.readFileSync(htmlPath, 'utf8'), 'text/html; charset=utf-8'); return; }
  if (req.method === 'GET' && url.pathname === '/api/state') {
    try { const s = snapshot(); send(res, 200, {...s, pending: pending(s.model), watching: watching()}); printed = undefined; }
    catch (e) { report(e); send(res, 503, {error: 'Model is being updated; showing the last loaded version.', faults: e.message}); }
    return;
  }
  if (req.method === 'POST' && url.pathname === '/api/feedback') {
    const origin = req.headers.origin; if (origin && origin !== `http://${host}`) { send(res, 403, {error: 'Invalid origin'}); return; }
    let chunks = [], length = 0;
    for await (const chunk of req) { length += chunk.length; if (length > 16384) { send(res, 413, {error: 'Feedback too long'}); return; } chunks.push(chunk); }
    // Asked again: the recheck may have ended while the body was read.
    if (reader && readerEnded()) { send(res, 403, {error: 'Invalid session'}); return; }
    let d; try { d = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { send(res, 400, {error: 'Invalid JSON'}); return; }
    // The printed type comes from a fixed list, so no text the reader sent reaches the output; no cap, as each refusal is one of the reader's own clicks.
    if (reader && !READER_TYPES.includes(d?.type)) {
      const kind = ['challenge', 'choose'].includes(d?.type) ? d.type : 'unknown type';
      console.log(`REFUSED ${kind} from the reader's address`);
      send(res, 403, {error: NOT_SENT}); return;
    }
    // Explain and note take no option; dropped so the reader's text is neither stored nor printed.
    if (reader) delete d.optionId;
    if (reader && stamped >= READER_LIMIT) { send(res, 429, {error: FULL}); return; }
    const snap = snapshot();
    if (snap.model.closed) { send(res, 409, {error: 'This review is closed.'}); return; }
    // Feedback on an older revision is kept while its flow, step and target still exist.
    const problem = check(d, snap.model);
    const gone = problem && d?.version !== snap.version && problem.includes('no longer present');
    if (problem) { send(res, gone ? 409 : 400, {error: gone ? `The diagram changed: ${problem}` : problem}); return; }
    const item = {id: crypto.randomUUID(), createdAt: new Date().toISOString(), type: d.type, targetType: d.targetType, targetId: d.targetId,
      ...(d.optionId !== undefined ? {optionId: d.optionId} : {}), flowId: d.flowId, stepId: d.stepId, version: d.version, revision: snap.model.revision,
      ...(reader ? {sender: 'recheck'} : {}), ...(d.text?.trim() ? {text: d.text.trim()} : {})};
    fs.appendFileSync(feedbackPath, JSON.stringify(item) + '\n', {mode: 0o600});
    if (reader) {
      stamped++;
      // Stored by now: a failed append must not become a 500 and a resend; recheck-ids.mjs rebuilds the file from the log.
      try { appendId(item.id); } catch (e) { console.error(`Cannot append to ${idsPath}: ${e.message}`); }
    }
    console.log(`FEEDBACK ${item.id} ${item.type} ${item.targetType}=${item.targetId}${item.optionId ? ' option=' + item.optionId : ''}`);
    send(res, 201, {id: item.id}); return;
  }
  send(res, 404, {error: 'Not found'});
} catch (e) { console.error('request failed:', e.message); send(res, 500, {error: 'Local review server error'}); } };

const server = http.createServer(handler(false)), readerServer = http.createServer(handler(true));
const endWatch = setInterval(() => { if (readerEnded()) clearInterval(endWatch); }, 200);
endWatch.unref();
// The user's port first: port 0 could otherwise be given the very port the user asked for.
server.listen(port, '127.0.0.1', () => readerServer.listen(0, '127.0.0.1', () => {
  console.log(`REVIEW_URL http://127.0.0.1:${server.address().port}/?token=${token}\nREADER_URL http://127.0.0.1:${readerServer.address().port}/?token=${readerToken}\nMODEL ${modelPath}\nFEEDBACK ${feedbackPath}`);
  if (missing) console.log(missingLine(missing));
}));
