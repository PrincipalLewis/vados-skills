#!/usr/bin/env node
// Backup for flow-images.mjs when no browser is available, or when the doc must stay text: prints each flow as a
// Mermaid flowchart with only the boxes it touches (inside their groups) and arrows numbered by step, plus its steps.
// usage: node flow-mermaid.mjs <review-folder> [flow-id ...]   (default: every flow)
import path from 'node:path';
import {snapshot} from './model.mjs';
import {stepList} from './page.mjs';

const [folder, ...wanted] = process.argv.slice(2);
if (!folder) { console.error('Usage: node flow-mermaid.mjs <review-folder> [flow-id ...]'); process.exit(2); }
const quote = s => s.replace(/"/g, "'");

function mermaid(model, flow) {
  const node = id => model.nodes.find(n => n.id === id), edge = id => model.edges.find(e => e.id === id);
  const labels = new Map();
  flow.steps.forEach((s, i) => { for (const e of [s.edge, ...(s.also ?? [])]) labels.set(e, [...(labels.get(e) ?? []), `${i + 1}. ${s.title}`]); });
  const shown = new Set();
  for (const id of labels.keys()) for (const end of [edge(id).from, edge(id).to]) for (let n = end; n; n = node(n).parent) shown.add(n);
  const kids = parent => model.nodes.filter(n => shown.has(n.id) && (n.parent ?? null) === parent);
  const out = ['flowchart LR'];
  const emit = (parent, pad) => {
    for (const n of kids(parent)) {
      if (kids(n.id).length) { out.push(`${pad}subgraph ${n.id}["${quote(n.label)}"]`); emit(n.id, pad + '  '); out.push(`${pad}end`); continue; }
      out.push(`${pad}${n.id}["${quote(n.label)}"]`);
      if (n.status === 'proposed' || n.status === 'changed') out.push(`${pad}class ${n.id} ${n.status}`);
    }
  };
  emit(null, '  ');
  for (const [id, ls] of labels) out.push(`  ${edge(id).from} -->|"${quote(ls.join(' / '))}"| ${edge(id).to}`);
  out.push('  classDef proposed stroke-dasharray: 5 5', '  classDef changed stroke-width: 2px');
  return out.join('\n');
}

try {
  const {model} = snapshot(path.join(path.resolve(folder), 'model.json'));
  const flows = wanted.length ? wanted.map(id => model.flows.find(f => f.id === id) ?? (() => { throw Error(`Unknown flow: ${id}`); })()) : model.flows;
  for (const f of flows) console.log(`### ${f.title}\n\nDashed boxes are new, thick ones change.\n\n\`\`\`mermaid\n${mermaid(model, f)}\n\`\`\`\n\n${stepList(f)}\n`);
} catch (e) { console.error(e.message); process.exit(1); }
