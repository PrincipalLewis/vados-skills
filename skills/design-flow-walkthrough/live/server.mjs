#!/usr/bin/env node
// Local-only review channel. The page submits feedback events; only the agent edits model.json.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {snapshot as readSnapshot, readFeedback, missingDetail, FEEDBACK_TYPES} from './model.mjs';

const dir = process.argv[2] && path.resolve(process.argv[2]);
if (!dir) { console.error('Usage: node server.mjs <review-folder> [port]'); process.exit(2); }
const port = process.argv[3] === undefined ? 0 : Number(process.argv[3]);
if (!Number.isInteger(port) || port < 0 || port > 65535) { console.error('Invalid port'); process.exit(2); }
const modelPath = path.join(dir, 'model.json'), feedbackPath = path.join(dir, 'feedback.ndjson'), watchPath = path.join(dir, '.watching');
const htmlPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'graph.html');
const token = crypto.randomBytes(24).toString('base64url');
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

let missing;
try { missing = missingDetail(snapshot().model).length; } catch (e) { console.error(`Cannot read model: ${e.message}`); process.exit(1); }
fs.closeSync(fs.openSync(feedbackPath, 'a', 0o600)); // so a watcher has a file to follow

const server = http.createServer(async (req, res) => { try {
  const url = new URL(req.url, 'http://127.0.0.1');
  const host = req.headers.host || '';
  if (!/^127\.0\.0\.1:\d+$/.test(host)) { send(res, 403, {error: 'Invalid host'}); return; }
  if (url.searchParams.get('token') !== token && req.headers['x-review-token'] !== token) { send(res, 403, {error: 'Invalid session'}); return; }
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
    let d; try { d = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { send(res, 400, {error: 'Invalid JSON'}); return; }
    const snap = snapshot();
    if (snap.model.closed) { send(res, 409, {error: 'This review is closed.'}); return; }
    // Feedback on an older revision is kept while its flow, step and target still exist.
    const problem = check(d, snap.model);
    const gone = problem && d?.version !== snap.version && problem.includes('no longer present');
    if (problem) { send(res, gone ? 409 : 400, {error: gone ? `The diagram changed: ${problem}` : problem}); return; }
    const item = {id: crypto.randomUUID(), createdAt: new Date().toISOString(), type: d.type, targetType: d.targetType, targetId: d.targetId,
      ...(d.optionId !== undefined ? {optionId: d.optionId} : {}), flowId: d.flowId, stepId: d.stepId, version: d.version, revision: snap.model.revision,
      ...(d.text?.trim() ? {text: d.text.trim()} : {})};
    fs.appendFileSync(feedbackPath, JSON.stringify(item) + '\n', {mode: 0o600});
    console.log(`FEEDBACK ${item.id} ${item.type} ${item.targetType}=${item.targetId}${item.optionId ? ' option=' + item.optionId : ''}`);
    send(res, 201, {id: item.id}); return;
  }
  send(res, 404, {error: 'Not found'});
} catch (e) { console.error('request failed:', e.message); send(res, 500, {error: 'Local review server error'}); } });

server.listen(port, '127.0.0.1', () => {
  console.log(`REVIEW_URL http://127.0.0.1:${server.address().port}/?token=${token}\nMODEL ${modelPath}\nFEEDBACK ${feedbackPath}`);
  if (missing) console.log(`${missing} changed or proposed elements have no change detail; the next revision needs it`);
});
