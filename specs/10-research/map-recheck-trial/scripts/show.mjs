#!/usr/bin/env node
// usage: node show.mjs <skill-live-dir> <map-folder> <reference-model.json> (pending entries by target and step only)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const [live, folder, refPath] = process.argv.slice(2);
const cur = JSON.parse(fs.readFileSync(path.join(folder, 'model.json'), 'utf8')), ref = JSON.parse(fs.readFileSync(refPath, 'utf8'));
const pend = execFileSync('node', [path.join(live, 'feedback.mjs'), 'pending', folder], {encoding: 'utf8'}).trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
const strip = x => x && Object.fromEntries(Object.entries(x).filter(([k]) => !['x', 'y', 'explain'].includes(k)));
const el = (m, t, id) => (t === 'node' ? m.nodes : m.edges).find(e => e.id === id);
const st = (m, f, s) => m.flows.find(x => x.id === f)?.steps.find(x => x.id === s);
for (const f of pend) {
  const c = strip(el(cur, f.targetType, f.targetId)), r = strip(el(ref, f.targetType, f.targetId));
  const cs = st(cur, f.flowId, f.stepId), rs = st(ref, f.flowId, f.stepId);
  console.log(`== ${f.id} ${f.createdAt} ${f.type} ${f.targetType}=${f.targetId} at ${f.flowId}/${f.stepId}\n   text: ${f.text ?? ''}`);
  console.log(`   target ${JSON.stringify(c) === JSON.stringify(r) ? 'SAME as reference' : 'DIFFERS from reference'}: ${JSON.stringify(c)}`);
  if (JSON.stringify(c) !== JSON.stringify(r)) console.log(`   reference: ${JSON.stringify(r)}`);
  console.log(`   step ${JSON.stringify(cs) === JSON.stringify(rs) ? 'SAME' : 'DIFFERS'}: ${JSON.stringify(cs)}`);
  if (JSON.stringify(cs) !== JSON.stringify(rs)) console.log(`   reference step: ${JSON.stringify(rs)}`);
  if (el(cur, f.targetType, f.targetId)?.explain) console.log(`   current explain: ${el(cur, f.targetType, f.targetId).explain}`);
}
