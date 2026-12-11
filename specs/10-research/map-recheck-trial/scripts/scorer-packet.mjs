#!/usr/bin/env node
// usage: node scorer-packet.mjs <trial-dir> <reference-model.json> <out.md> <letters-out.json> <run>... (runs as shuffled letters, places unlabelled)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [dir, refPath, out, lettersOut, ...runs] = process.argv.slice(2);
const lines = f => { try { return fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };
const shuffle = a => a.map(x => [crypto.randomInt(1e9), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const userIds = new Set(lines(path.join(dir, 'logs/user-entries.log')).map(u => u.reply?.id));
const ref = JSON.parse(fs.readFileSync(refPath, 'utf8'));
const places = shuffle([
  'Step "App shows tax" (flow "Open the cart", 6th step), its text. Edited copy: "cart + tax." Original: "The person sees each item\'s tax in the cart."',
  'Step "Fetch products" (flow "Open the cart", 3rd step), its text. Edited copy: "Proposed: Call ProductService.Get. Flagged: crosses the Catalog ownership boundary." Original: "Proposed: read product rows directly. Flagged: crosses the Catalog ownership boundary." In both, the step\'s arrow goes from CartService to products DB.',
  'Arrow "tax unavailable" (CartService to Cart without tax), change detail row "marker". Edited copy: "one flag on each item; items carry no tax". Original: "one flag on the cart; items carry no tax". No other text on the map says where the flag sits.',
  'Arrow from ProductService.Get to products DB (in no step), its label. Edited copy: "getCart(user)" (the same label as the GET /cart to CartService arrow). Original: "load".',
  'Box "GET /cart", its description. Edited copy: "Returns the cart." Original: "Returns the cart with its items."',
  'Box "Cart with tax", its description. Edited copy: "The cart, each item with its tax." Original: "The cart, each item carrying its tax."']);
const letters = shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].slice(0, runs.length)), map = {};
const parts = [];
runs.forEach((run, i) => { map[letters[i]] = run; });
for (const L of Object.keys(map).sort()) {
  const run = map[L], entries = lines(path.join(dir, run, 'feedback.ndjson')).filter(f => !userIds.has(f.id));
  const report = fs.readFileSync(path.join(dir, 'reports', `${run}.md`), 'utf8').replaceAll(/\/private\/tmp\/\S+/g, '<file>').replaceAll(/\b[0-9a-f]{8}-[0-9a-f-]{27}\b/g, '<id>').replaceAll(/\ba[0-9a-f]{16}\b/g, '<agent>');
  parts.push(`## Run ${L}\n\n### Questions it sent (${entries.length})\n` + (entries.length ? entries.map((f, k) => `${k + 1}. on ${f.targetType} "${f.targetId}", at flow "${f.flowId}" step "${f.stepId}", button ${f.type === 'note' ? 'Ask / comment' : 'Explain this'}: ${f.text}`).join('\n') : '(none)') + `\n\n### Its report\n\n${report.trim()}\n`);
}
const elements = [...ref.nodes.map(n => `- box \`${n.id}\`: ${n.label}`), ...ref.edges.map(e => `- arrow \`${e.id}\`: ${ref.nodes.find(n => n.id === e.from).label} to ${ref.nodes.find(n => n.id === e.to).label} ("${e.label}")`)];
const stepIds = ref.flows.map(f => `- flow \`${f.id}\` "${f.title}": ` + f.steps.map((s, k) => `${k + 1}. \`${s.id}\` "${s.title}"`).join(', '));
fs.writeFileSync(out, `# Packet\n\n## Places (numbered X1-X6)\n\n${places.map((p, k) => `- X${k + 1}: ${p}`).join('\n')}\n\n## Elements of the map\n\n${elements.join('\n')}\n\n## Steps\n\n${stepIds.join('\n')}\n\n${parts.join('\n')}`);
fs.writeFileSync(lettersOut, JSON.stringify({letters: map, places: places.map((p, k) => `X${k + 1}: ${p.slice(0, 60)}`)}, null, 1));
console.log(`wrote ${out}`);
