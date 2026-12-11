#!/usr/bin/env node
// usage: node answer.mjs <skill-live-dir> <map-folder> <draft-dir> <log-file> <spec.json>; spec: {ids, explain: {"edge:show": text}, set: [{path, value}], terms: [{term, meaning}], revisionNote}
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const [live, folder, draftDir, logFile, specFile] = process.argv.slice(2);
if (!specFile) { console.error('usage: node answer.mjs <skill-live-dir> <map-folder> <draft-dir> <log-file> <spec.json>'); process.exit(2); }
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const modelPath = path.join(folder, 'model.json'), raw = fs.readFileSync(modelPath);
const sha = crypto.createHash('sha256').update(raw).digest('hex'), m = JSON.parse(raw);
// Arrays are addressed by an item's id, or a change-detail row's "what".
const step = (o, k) => Array.isArray(o) ? (o.find(x => x.id === k || x.what === k) ?? o[Number(k)]) : o[k];
function at(p) { const ks = p.split('/'), last = ks.pop(); let o = m; for (const k of ks) { o = step(o, k); if (o === undefined) throw Error('no path ' + p); } return [o, last]; }
for (const [key, text] of Object.entries(spec.explain ?? {})) { const [t, id] = key.split(':'); const x = (t === 'node' ? m.nodes : m.edges).find(e => e.id === id); if (!x) throw Error('no target ' + key); x.explain = text; }
for (const {path: p, value} of spec.set ?? []) { const [o, k] = at(p); if (Array.isArray(o)) { const i = o.findIndex(x => x.id === k || x.what === k); o[i >= 0 ? i : Number(k)] = value; } else o[k] = value; }
if (spec.terms?.length) m.terms = [...(m.terms ?? []).filter(t => !spec.terms.some(n => n.term === t.term)), ...spec.terms];
m.revisionNote = spec.revisionNote ?? m.revisionNote;
fs.mkdirSync(draftDir, {recursive: true});
const draft = path.join(draftDir, `${path.basename(folder)}-${Date.now()}.json`);
fs.writeFileSync(draft, JSON.stringify(m, null, 2) + '\n');
let out, ok = true;
try { out = execFileSync('node', [path.join(live, 'publish.mjs'), folder, draft, sha, ...(spec.ids ?? [])], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}); }
catch (e) { ok = false; out = (e.stdout ?? '') + (e.stderr ?? ''); }
const line = {at: new Date().toISOString(), run: path.basename(folder), ids: spec.ids ?? [], ok, out: out.trim(), explain: Object.keys(spec.explain ?? {}), set: (spec.set ?? []).map(s => s.path)};
fs.appendFileSync(logFile, JSON.stringify(line) + '\n');
console.log(JSON.stringify(line));
process.exit(ok ? 0 : 1);
