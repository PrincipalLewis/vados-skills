// Builds the read-only review page with the model embedded (used by snapshot.mjs and flow-images.mjs).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {snapshot} from './model.mjs';

export function snapshotPage(folder) {
  const {model, version} = snapshot(path.join(path.resolve(folder), 'model.json'));
  const page = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'graph.html'), 'utf8');
  const style = page.match(/<style>[\s\S]*?<\/style>/)?.[0], body = page.match(/<body>([\s\S]*)<\/body>/)?.[1];
  if (!style || !body || !body.includes('<script>')) throw Error('graph.html layout changed; update page.mjs');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const takenAt = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  const data = JSON.stringify({model, version, takenAt}).replace(/</g, '\\u003c'); // U+2028/9 are legal in script strings since ES2019
  // The Artifact host adds doctype, head and body; the page starts with its title.
  const html = `<title>${esc(model.title)}</title>\n${style}\n${body.replace('<script>', () => `<script>window.__SNAPSHOT__=${data};</script>\n<script>`)}`;
  return {model, html};
}

// Markdown list of a flow's steps, for the design doc under its picture.
export function stepList(flow) {
  return flow.steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join('\n');
}
