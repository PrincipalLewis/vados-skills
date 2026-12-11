import fs from 'node:fs';
const m = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const nodes = m.nodes ?? [], edges = m.edges ?? [], flows = m.flows ?? [];
const out = [], n = {a: 0, b: 0, c: 0};
const hit = (c, id, what) => { out.push(`${c} ${id} ${what}`); n[c]++; };
const used = new Set(flows.flatMap(f => f.steps.flatMap(s => [s.edge, ...(s.also ?? [])])));
for (const e of edges) if (!used.has(e.id)) hit('a', e.id, `${e.from}->${e.to} ${e.label ?? ''}`.trim());
const known = new Set([...nodes, ...edges].map(x => x.label).concat((m.terms ?? []).map(t => t.term)));
const code = /\b(?:[A-Za-z]+[a-z][A-Z][A-Za-z]*(?:\.[A-Za-z_]\w*)*|[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)+|[A-Za-z_]\w*\([^)]*\))/g;
const scan = (id, text) => { for (const w of new Set(String(text ?? '').match(code) ?? [])) if (!known.has(w)) hit('b', id, w); };
const detail = (id, d) => { if (!d) return; scan(id, d.why); (d.rows ?? []).forEach(r => [r.what, r.today, r.planned].forEach(t => scan(id, t)));
  for (const l of Object.values(d.steps ?? {})) l.forEach(s => scan(id, s.text)); (d.open ?? []).forEach(t => scan(id, t)); };
for (const x of [...nodes, ...edges]) { scan(x.id, x.description); detail(x.id, x.changeDetail); }
for (const f of flows) for (const s of f.steps) scan(`${f.id}/${s.id}`, s.text);
for (const x of nodes) if (x.status === 'existing' && !x.source && x.level !== 'actor' && x.level !== 'outcome') hit('c', x.id, 'existing without source');
console.log(out.join('\n') + (out.length ? '\n' : '') + `COUNTS a=${n.a} b=${n.b} c=${n.c}`);
