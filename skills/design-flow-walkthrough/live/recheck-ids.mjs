#!/usr/bin/env node
// Rebuilds <folder>/recheck-ids.txt from the stamped entries of feedback.ndjson: one id a line, in createdAt order.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {readFeedback} from './model.mjs';

const folder = process.argv[2];
if (!folder) { console.error('Usage: node recheck-ids.mjs <review-folder>'); process.exit(2); }
const dir = path.resolve(folder), file = path.join(dir, 'recheck-ids.txt');
let isFolder; try { isFolder = fs.statSync(dir).isDirectory(); } catch { isFolder = false; }
if (!isFolder) { console.error(`${folder} is not a folder`); process.exit(1); }

const at = f => String(f.createdAt ?? '');
let tmp;
try {
  // Only ids with no whitespace: the count reads the file as ids split on whitespace.
  const stamped = readFeedback(path.join(dir, 'feedback.ndjson')).filter(f => f?.sender === 'recheck' && typeof f.id === 'string' && /^\S+$/.test(f.id));
  // Array sort is stable, so entries with one createdAt keep their log order.
  const ids = [...new Set(stamped.sort((a, b) => (at(a) < at(b) ? -1 : at(a) > at(b) ? 1 : 0)).map(f => f.id))];
  tmp = path.join(dir, `.recheck-ids-${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tmp, ids.map(id => `${id}\n`).join(''), {flag: 'wx', mode: 0o600});
  fs.renameSync(tmp, file);
  console.log(`wrote ${file} (${ids.length} id(s))`);
} catch (e) {
  // A write that fails partway leaves the temp file too, not only a failed rename.
  if (tmp) try { fs.rmSync(tmp, {force: true}); } catch {}
  console.error(e.message); process.exit(1);
}
