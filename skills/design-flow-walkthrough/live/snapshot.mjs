#!/usr/bin/env node
// Writes a read-only, self-contained copy of the review page for sharing as an Artifact.
// usage: node snapshot.mjs <review-folder> <out.html>
import fs from 'node:fs';
import {missingDetail} from './model.mjs';
import {snapshotPage} from './page.mjs';

const [folder, out] = process.argv.slice(2);
if (!folder || !out) { console.error('Usage: node snapshot.mjs <review-folder> <out.html>'); process.exit(2); }
try {
  const {model, html} = snapshotPage(folder), missing = missingDetail(model).length;
  fs.writeFileSync(out, html);
  console.log(`wrote ${out} (revision ${model.revision})`);
  if (missing) console.log(`${missing} changed or proposed elements have no change detail; the next revision needs it`);
} catch (e) { console.error(e.message); process.exit(1); }
