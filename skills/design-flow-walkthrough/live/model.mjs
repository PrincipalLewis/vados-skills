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
const obj = v => typeof v === 'object' && v !== null && !Array.isArray(v);
const words = v => v.trim().split(/\s+/).length;
const flagged = i => i.status === 'changed' || i.status === 'proposed';
const SIDES = [{ key: 'today', name: 'Today', neededBy: 'removed', marks: ['gone'] }, { key: 'planned', name: 'Planned', neededBy: 'proposed', marks: ['new', 'changed'] }];
export const DETAIL_POINTER = 'See references/model.md, changeDetail.';
export const aboutDetail = fault => fault.includes('change detail');
export const missingLine = count => `${count} changed or proposed elements have no change detail; the next revision needs it`;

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

// variants: the ids of the listed variants; undefined when the map lists none, null when the list is faulty
function variants(m, strict, errs) {
  const v = m.variants;
  if (v === undefined) return undefined;
  if (!Array.isArray(v) || v.some(x => !obj(x) || !text(x.label))) { errs.push('variants must be a list of {id, label}'); return null; }
  const before = errs.length, seen = ids(v, 'variant', errs);
  if (errs.length > before) return null;
  if (strict) {
    if (v.length < 2) errs.push(`${v.length} variant${v.length === 1 ? '' : 's'}; at least 2`);
    if (v.length > 2) errs.push(`${v.length} variants; at most 2`);
    for (const x of v) if (words(x.label) > 3) errs.push(`variant ${x.id}: label is ${words(x.label)} words; at most 3`);
  }
  return [...seen];
}

function byVariant(p, n, r, listed, capped, errs) {
  const pv = r.plannedByVariant;
  if (!obj(pv) || Object.values(pv).some(v => !text(v))) { errs.push(`${p}: row ${n} Planned per variant must be an object of texts`); return; }
  if (!capped || listed === null) return;
  if (listed === undefined) { errs.push(`${p}: row ${n} has a Planned per variant, but the map lists no variants`); return; }
  if (r.planned !== undefined) errs.push(`${p}: row ${n} has both a Planned text and a Planned per variant; keep one`);
  for (const id of listed) if (!Object.hasOwn(pv, id)) errs.push(`${p}: row ${n} has no Planned text for variant ${id}`);
  for (const [id, v] of Object.entries(pv)) {
    if (!listed.includes(id)) errs.push(`${p}: row ${n} Planned names variant ${id}, which the map does not list`);
    else if (words(v) > 12) errs.push(`${p}: row ${n} Planned for ${id} is ${words(v)} words; at most 12`);
  }
  const texts = Object.values(pv).map(v => v.trim());
  if (texts.length > 1 && texts.every(v => v === texts[0])) errs.push(`${p}: row ${n} has the same Planned text for every variant; write it once as Planned`);
}

// changeDetail: the read level tests only the shape the page draws, so a cap changed later cannot stop a stored map from opening
function changeDetail(at, el, strict, errs, listed) {
  const d = el.changeDetail, st = el.status, p = `${at}: change detail`;
  if (d === undefined) { if (strict && flagged(el)) errs.push(`${at}: a ${st} element needs change detail (a why and 1 to 4 rows)`); return; }
  if (!obj(d)) { errs.push(`${p} must be an object with a why and rows`); return; }
  if (strict && (st === 'existing' || st === 'uncertain')) errs.push(`${at}: change detail is not allowed on an ${st} element`);
  const capped = strict && (flagged(el) || st === 'removed'), needs = side => st === 'changed' || st === side.neededBy;
  const over = (part, v, max) => { if (capped && words(v) > max) errs.push(`${p}: ${part} is ${words(v)} words; at most ${max}`); };
  if (!text(d.why)) errs.push(`${p}: why is required`); else over('why', d.why, 25);
  if (!Array.isArray(d.rows) || !d.rows.length || d.rows.some(r => !obj(r) || !text(r.what))) errs.push(`${p}: rows must be a non-empty list of rows, each with a what`);
  else {
    if (capped && d.rows.length > 4) errs.push(`${p}: ${d.rows.length} rows; at most 4`);
    d.rows.forEach((r, i) => {
      over(`row ${i + 1} what`, r.what, 3);
      for (const side of SIDES) {
        const v = r[side.key], perVariant = side.key === 'planned' && r.plannedByVariant !== undefined;
        if (v === undefined) { if (capped && needs(side) && !perVariant) errs.push(`${p}: row ${i + 1} has no ${side.name} text; a ${st} element needs one`); }
        else if (!text(v)) errs.push(`${p}: row ${i + 1} ${side.name} must be text`);
        else over(`row ${i + 1} ${side.name}`, v, 12);
      }
      if (r.plannedByVariant !== undefined) byVariant(p, i + 1, r, listed, capped, errs);
    });
  }
  const s = d.steps;
  if (s !== undefined) {
    if (!obj(s) || SIDES.some(({ key }) => !Array.isArray(s[key]) || s[key].some(x => !obj(x) || !text(x.text)))) errs.push(`${p}: steps must hold a Today list and a Planned list of steps with text`);
    else if (capped) for (const side of SIDES) {
      const list = s[side.key];
      if (!list.length && needs(side)) errs.push(`${p}: no ${side.name} steps; a ${st} element needs one`);
      if (list.length > 5) errs.push(`${p}: ${list.length} ${side.name} steps; at most 5`);
      list.forEach((x, i) => {
        over(`${side.name} step ${i + 1}`, x.text, 8);
        if (x.mark !== undefined && !side.marks.includes(x.mark)) errs.push(`${p}: ${side.name} step ${i + 1} mark must be ${side.marks.join(' or ')}`);
      });
    }
  }
  if (d.open !== undefined) {
    if (!Array.isArray(d.open) || d.open.some(o => !text(o))) errs.push(`${p}: open lines must be a list of text`);
    else if (capped) {
      if (d.open.length > 2) errs.push(`${p}: ${d.open.length} open lines; at most 2`);
      d.open.forEach((o, i) => over(`open line ${i + 1}`, o, 15));
    }
  }
}

export function validate(m, { strict = false } = {}) {
  const errs = [];
  if (!m || !text(m.title) || !str(m.subtitle) || !Number.isInteger(m.revision) || m.revision < 1) errs.push('title, subtitle and a positive integer revision are required');
  if (!Array.isArray(m?.nodes) || !m.nodes.length || !Array.isArray(m?.edges) || !Array.isArray(m?.flows) || !m.flows.length) { errs.push('nodes, edges and flows are required'); throw Error(errs.join('\n')); }
  const ns = ids(m.nodes, 'node', errs), es = ids(m.edges, 'edge', errs); ids(m.flows, 'flow', errs);
  const byId = new Map(m.nodes.map(n => [n.id, n])), listed = variants(m, strict, errs);
  for (const n of m.nodes) {
    const at = `node ${n.id}`;
    if (!text(n.label) || !str(n.description)) errs.push(`${at}: label and description are required`);
    if (!LEVELS.includes(n.level)) errs.push(`${at}: level must be one of ${LEVELS.join(', ')}`);
    if (!STATUSES.includes(n.status)) errs.push(`${at}: status must be one of ${STATUSES.join(', ')}`);
    if (!Number.isFinite(n.x) || !Number.isFinite(n.y) || n.x < 0 || n.y < 0) errs.push(`${at}: x and y must be non-negative numbers`);
    if (n.parent !== undefined && !ns.has(n.parent)) errs.push(`${at}: parent ${n.parent} does not exist`);
    if (n.collapsed !== undefined && typeof n.collapsed !== 'boolean') errs.push(`${at}: collapsed must be a boolean`);
    https(at, n.source, errs); alternatives(at, n.alternatives, errs); issues(at, n.issues, errs); explained(at, n.explain, errs); changeDetail(at, n, strict, errs, listed);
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
    https(at, e.source, errs); alternatives(at, e.alternatives, errs); issues(at, e.issues, errs); explained(at, e.explain, errs); changeDetail(at, e, strict, errs, listed);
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

export function missingDetail(m) {
  const names = (items, kind) => items.filter(i => flagged(i) && i.changeDetail === undefined).map(i => `${kind} ${i.id}`);
  return [...names(m.nodes, 'node'), ...names(m.edges, 'edge')];
}

export function snapshot(file) {
  const raw = fs.readFileSync(file, 'utf8'), model = JSON.parse(raw);
  validate(model);
  return { model, version: crypto.createHash('sha256').update(raw).digest('hex') };
}

// CLI: node model.mjs <model.json> — validate only, at the strict level.
if (process.argv[1] && import.meta.url === new URL(`file://${fs.realpathSync(process.argv[1])}`).href) {
  try { validate(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), { strict: true }); console.log('valid'); }
  catch (e) { console.error(e.message); if (aboutDetail(e.message)) console.error(DETAIL_POINTER); process.exit(1); }
}

export function readFeedback(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
}
