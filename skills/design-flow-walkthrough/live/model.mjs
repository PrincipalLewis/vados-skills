import fs from 'node:fs';
import crypto from 'node:crypto';

export const LEVELS = ['actor', 'domain', 'service', 'api', 'component', 'datastore', 'queue', 'external', 'outcome'];
export const KINDS = ['grpc', 'http', 'db', 'event', 'call', 'internal'];
export const STATUSES = ['existing', 'proposed', 'changed', 'removed', 'uncertain'];
export const FEEDBACK_TYPES = ['note', 'choose', 'challenge', 'explain'];
export const MODES = ['design', 'explain'];

const ID = /^[a-zA-Z0-9_-]+$/;
const str = v => typeof v === 'string';
const text = v => typeof v === 'string' && v.trim().length > 0;

function ids(items, kind, errs) {
  const seen = new Set();
  for (const i of items) {
    if (!i || !str(i.id) || !ID.test(i.id) || seen.has(i.id)) errs.push(`invalid or duplicate ${kind} id: ${i?.id}`);
    else seen.add(i.id);
  }
  return seen;
}

function alternatives(owner, list, errs) {
  if (list === undefined) return;
  if (!Array.isArray(list)) { errs.push(`${owner}: alternatives must be an array`); return; }
  ids(list, `${owner} alternative`, errs);
  for (const a of list) if (!text(a?.title) || !str(a?.summary ?? '') || !str(a?.tradeoff ?? '')) errs.push(`${owner}: alternative ${a?.id} needs a title`);
}

function issues(owner, list, errs) {
  if (list === undefined) return;
  if (!Array.isArray(list)) { errs.push(`${owner}: issues must be an array`); return; }
  for (const i of list) if (!text(i?.rule) || !str(i?.source ?? '')) errs.push(`${owner}: each issue needs a rule`);
}

// explain: Claude's plain-language answer to an "Explain this" request, shown in the inspector
function explained(owner, v, errs) {
  if (v !== undefined && !text(v)) errs.push(`${owner}: explain must be non-empty text`);
}

function https(owner, v, errs) {
  if (v === undefined) return;
  try { if (new URL(v).protocol !== 'https:') throw 0; } catch { errs.push(`${owner}: source must be an https URL`); }
}

export function validate(m) {
  const errs = [];
  if (!m || !text(m.title) || !str(m.subtitle) || !Number.isInteger(m.revision) || m.revision < 1) errs.push('title, subtitle and a positive integer revision are required');
  if (!Array.isArray(m?.nodes) || !m.nodes.length || !Array.isArray(m?.edges) || !Array.isArray(m?.flows) || !m.flows.length) { errs.push('nodes, edges and flows are required'); throw Error(errs.join('\n')); }
  const ns = ids(m.nodes, 'node', errs), es = ids(m.edges, 'edge', errs); ids(m.flows, 'flow', errs);
  const byId = new Map(m.nodes.map(n => [n.id, n]));
  for (const n of m.nodes) {
    const at = `node ${n.id}`;
    if (!text(n.label) || !str(n.description)) errs.push(`${at}: label and description are required`);
    if (!LEVELS.includes(n.level)) errs.push(`${at}: level must be one of ${LEVELS.join(', ')}`);
    if (!STATUSES.includes(n.status)) errs.push(`${at}: status must be one of ${STATUSES.join(', ')}`);
    if (!Number.isFinite(n.x) || !Number.isFinite(n.y) || n.x < 0 || n.y < 0) errs.push(`${at}: x and y must be non-negative numbers`);
    if (n.parent !== undefined && !ns.has(n.parent)) errs.push(`${at}: parent ${n.parent} does not exist`);
    if (n.collapsed !== undefined && typeof n.collapsed !== 'boolean') errs.push(`${at}: collapsed must be a boolean`);
    https(at, n.source, errs); alternatives(at, n.alternatives, errs); issues(at, n.issues, errs); explained(at, n.explain, errs);
  }
  for (const n of m.nodes) { // parent chains must end
    const seen = new Set([n.id]); let p = n.parent;
    while (p !== undefined && byId.has(p)) { if (seen.has(p)) { errs.push(`node ${n.id}: parent cycle`); break; } seen.add(p); p = byId.get(p).parent; }
  }
  for (const e of m.edges) {
    const at = `edge ${e.id}`;
    if (!ns.has(e.from) || !ns.has(e.to)) errs.push(`${at}: from and to must be node ids`);
    if (!str(e.label)) errs.push(`${at}: label is required`);
    if (!KINDS.includes(e.kind)) errs.push(`${at}: kind must be one of ${KINDS.join(', ')}`);
    if (!STATUSES.includes(e.status)) errs.push(`${at}: status must be one of ${STATUSES.join(', ')}`);
    https(at, e.source, errs); alternatives(at, e.alternatives, errs); issues(at, e.issues, errs); explained(at, e.explain, errs);
    if (e.description !== undefined && !str(e.description)) errs.push(`${at}: description must be a string`);
  }
  const stepIds = new Map();
  for (const f of m.flows) {
    if (!text(f.title) || !str(f.description) || !Array.isArray(f.steps) || !f.steps.length) { errs.push(`flow ${f.id}: title, description and steps are required`); continue; }
    stepIds.set(f.id, ids(f.steps, `flow ${f.id} step`, errs));
    if (f.pair !== undefined && (f.pair === f.id || !m.flows.some(x => x.id === f.pair))) errs.push(`flow ${f.id}: pair must name another flow`);
    for (const s of f.steps) {
      if (!es.has(s.edge) || !text(s.title) || !str(s.text)) errs.push(`flow ${f.id} step ${s.id}: an existing edge, title and text are required`);
      if (s.change !== undefined && !text(s.change)) errs.push(`flow ${f.id} step ${s.id}: change must be non-empty text`);
      if (s.also !== undefined && (!Array.isArray(s.also) || s.also.some(x => !es.has(x)))) errs.push(`flow ${f.id} step ${s.id}: also must be an array of edge ids`);
    }
  }
  if (m.mode !== undefined && !MODES.includes(m.mode)) errs.push(`mode must be one of ${MODES.join(', ')}`);
  if (m.closed !== undefined && (typeof m.closed !== 'object' || m.closed === null || !str(m.closed.doc ?? ''))) errs.push('closed must be an object with an optional doc path');
  const terms = m.terms ?? [];
  if (!Array.isArray(terms) || terms.some(t => !text(t?.term) || !text(t?.meaning))) errs.push('terms must be an array of {term, meaning}');
  const choices = m.choices ?? [];
  if (!Array.isArray(choices)) errs.push('choices must be an array');
  else {
    ids(choices, 'choice', errs);
    for (const c of choices) {
      const at = `choice ${c.id}`;
      if (!text(c.question) || !Array.isArray(c.options) || c.options.length < 2) errs.push(`${at}: question and at least two options are required`);
      if (c.at !== undefined && !(stepIds.get(c.at?.flow)?.has(c.at?.step))) errs.push(`${at}: at must name an existing flow and step`);
      ids(c.options ?? [], `${at} option`, errs);
      for (const o of c.options ?? []) {
        if (!text(o.title)) errs.push(`${at} option ${o.id}: title is required`);
        if (o.node !== undefined && !ns.has(o.node)) errs.push(`${at} option ${o.id}: node does not exist`);
        if (o.flow !== undefined && !stepIds.has(o.flow)) errs.push(`${at} option ${o.id}: flow does not exist`);
      }
    }
  }
  if (!Array.isArray(m.acknowledgedFeedback) || m.acknowledgedFeedback.some(x => !str(x))) errs.push('acknowledgedFeedback must be an array of ids');
  const decisions = m.decisions ?? [];
  if (!Array.isArray(decisions)) errs.push('decisions must be an array');
  else { ids(decisions, 'decision', errs); for (const d of decisions) if (!text(d.summary) || (d.feedback !== undefined && !m.acknowledgedFeedback?.includes(d.feedback))) errs.push(`decision ${d.id}: summary required; feedback must be an acknowledged feedback id`); }
  if (errs.length) throw Error(errs.join('\n'));
}

export function snapshot(file) {
  const raw = fs.readFileSync(file, 'utf8'), model = JSON.parse(raw);
  validate(model);
  return { model, version: crypto.createHash('sha256').update(raw).digest('hex') };
}

// CLI: node model.mjs <model.json> — validate only.
if (process.argv[1] && import.meta.url === new URL(`file://${fs.realpathSync(process.argv[1])}`).href) {
  try { snapshot(process.argv[2]); console.log('valid'); } catch (e) { console.error(e.message); process.exit(1); }
}

export function readFeedback(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
}
