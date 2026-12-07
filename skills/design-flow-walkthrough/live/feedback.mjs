#!/usr/bin/env node
// pending <folder>: print unacknowledged feedback as JSON lines (full entries).
// watch <folder>:   print one short line per unacknowledged entry, then one per new entry. Run under Monitor.
import fs from 'node:fs';
import path from 'node:path';
import {readFeedback} from './model.mjs';

const [mode, folder] = process.argv.slice(2);
if (!['pending', 'watch'].includes(mode) || !folder) { console.error('Usage: node feedback.mjs pending|watch <review-folder>'); process.exit(2); }
const dir = path.resolve(folder), feedbackPath = path.join(dir, 'feedback.ndjson'), modelPath = path.join(dir, 'model.json');

function acknowledged() { try { return new Set(JSON.parse(fs.readFileSync(modelPath, 'utf8')).acknowledgedFeedback ?? []); } catch { return new Set(); } }
const short = (f, tag) => `${tag} ${f.id} ${f.type} ${f.targetType}=${f.targetId}${f.optionId ? ' option=' + f.optionId : ''}${f.text ? ' (has note)' : ''}`;

if (mode === 'pending') {
  const done = acknowledged();
  for (const f of readFeedback(feedbackPath)) if (!done.has(f.id)) console.log(JSON.stringify(f));
} else {
  const seen = new Set(), done = acknowledged();
  for (const f of readFeedback(feedbackPath)) { seen.add(f.id); if (!done.has(f.id)) console.log(short(f, 'PENDING')); }
  setInterval(() => {
    for (const f of readFeedback(feedbackPath)) if (!seen.has(f.id)) { seen.add(f.id); console.log(short(f, 'NEW')); }
  }, 700);
}
