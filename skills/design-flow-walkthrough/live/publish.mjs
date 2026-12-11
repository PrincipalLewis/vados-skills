#!/usr/bin/env node
// Publish a revised model atomically, rejecting stale drafts and unknown feedback ids.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {snapshot, validate, readFeedback, aboutDetail, DETAIL_POINTER} from './model.mjs';

const [folder, draft, base, ...ids] = process.argv.slice(2);
if (!folder || !draft || !base) { console.error('Usage: node publish.mjs <review-folder> <draft.json> <base-sha256> [feedback-id ...]'); process.exit(2); }
// Two models are read here, so each line of a fault starts with the one it is in.
const named = (name, read) => { try { return read(); } catch (e) { throw Error(e.message.split('\n').map(l => `${name}: ${l}`).join('\n')); } };
try {
  const file = path.join(path.resolve(folder), 'model.json'), current = named('current model', () => snapshot(file));
  if (current.version !== base) throw Error('Model changed since the draft was prepared; rebase on the latest model.');
  const next = named('draft', () => JSON.parse(fs.readFileSync(draft, 'utf8')));
  const known = new Set(readFeedback(path.join(path.resolve(folder), 'feedback.ndjson')).map(f => f.id));
  if (ids.some(id => !known.has(id))) throw Error('Cannot acknowledge an unknown feedback id.');
  next.revision = current.model.revision + 1;
  next.acknowledgedFeedback = [...new Set([...current.model.acknowledgedFeedback, ...ids])];
  named('draft', () => validate(next, {strict: true}));
  const tmp = path.join(path.dirname(file), `.model-${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2) + '\n', {flag: 'wx', mode: 0o600});
  try { fs.renameSync(tmp, file); } catch (e) { fs.rmSync(tmp, {force: true}); throw e; }
  console.log(`Published revision ${next.revision}; ${ids.length} feedback item(s) acknowledged.`);
} catch (e) { console.error(e.message); if (e.message.split('\n').some(line => line.startsWith('draft: ') && aboutDetail(line))) console.error(DETAIL_POINTER); process.exit(1); }
