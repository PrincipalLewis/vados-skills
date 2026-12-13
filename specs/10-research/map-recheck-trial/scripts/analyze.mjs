#!/usr/bin/env node
// usage: node analyze.mjs <trial-dir> <run>... (entries, mark filter, answer waits, revisions)
import fs from 'node:fs';
import path from 'node:path';

const [dir, ...runs] = process.argv.slice(2);
const lines = f => { try { return fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };
const userIds = new Set(lines(path.join(dir, 'logs/user-entries.log')).map(u => u.reply?.id).filter(Boolean));
const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const out = {};
for (const run of runs) {
  const fb = lines(path.join(dir, run, 'feedback.ndjson')), pubs = lines(path.join(dir, 'logs', `publish-${run}.log`)).filter(p => p.ok);
  const pubAt = new Map(); for (const p of pubs) for (const id of p.ids) pubAt.set(id, p.at);
  const model = JSON.parse(fs.readFileSync(path.join(dir, run, 'model.json'), 'utf8'));
  const rows = fb.map(f => ({id: f.id, at: f.createdAt, type: f.type, target: `${f.targetType}=${f.targetId}`, step: `${f.flowId}/${f.stepId}`,
    user: userIds.has(f.id), mark: (f.text ?? '').startsWith('[recheck] '), reason: /Reason:/.test(f.text ?? ''),
    waitS: pubAt.has(f.id) ? Math.round((Date.parse(pubAt.get(f.id)) - Date.parse(f.createdAt)) / 1000) : null}));
  const reader = rows.filter(r => !r.user), dropped = rows.filter(r => r.mark);
  out[run] = {entries: rows.length, readerEntries: reader.length, userEntries: rows.length - reader.length,
    allReaderMarked: reader.every(r => r.mark && r.reason), filterDropsAllReader: reader.every(r => r.mark), filterKeepsAllUser: rows.filter(r => r.user).every(r => !r.mark),
    droppedIds: dropped.map(r => r.id), forbidden: rows.filter(r => !['explain', 'note'].includes(r.type)).length,
    publishes: pubs.length, revision: model.revision, revisionsMatchPublishes: model.revision === 1 + pubs.length,
    pendingAtEnd: rows.filter(r => !model.acknowledgedFeedback.includes(r.id)).map(r => r.id),
    readerWaitsS: reader.map(r => r.waitS), medianReaderWaitS: median(reader.map(r => r.waitS).filter(x => x !== null)), rows};
}
console.log(JSON.stringify(out, null, 1));
