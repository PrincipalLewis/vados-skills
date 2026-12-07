#!/usr/bin/env node
// Saves each flow's 'only this flow' diagram as <review-folder>/flows/<flow-id>.png with headless Chrome,
// then prints Markdown for the design doc: the picture plus its numbered steps.
// --map also saves the whole map, every group open, as flows/map.png (the system context picture).
// usage: node flow-images.mjs <review-folder> [--map] [flow-id ...]   (default: every flow; CHROME_PATH overrides the browser)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {snapshotPage, stepList} from './page.mjs';

const MacBrowsers = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'];
const PathBrowsers = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];
const MeasureWindow = '6000,6000', Scale = '2', ScriptBudgetMs = '3000';

function browser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const mac = MacBrowsers.find(p => fs.existsSync(p));
  if (mac) return mac;
  for (const name of PathBrowsers) { try { return execFileSync('which', [name], {encoding: 'utf8'}).trim(); } catch {} }
  throw Error('No Chrome or Chromium found: set CHROME_PATH, or use flow-mermaid.mjs instead.');
}

const args = process.argv.slice(2), folder = args[0], withMap = args.includes('--map'), wanted = args.slice(1).filter(a => a !== '--map');
if (!folder) { console.error('Usage: node flow-images.mjs <review-folder> [--map] [flow-id ...]'); process.exit(2); }
// A throwaway profile keeps the person's own browser, logins and windows untouched.
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dfw-chrome-'));
try {
  const {model, html} = snapshotPage(folder), bin = browser();
  const flows = wanted.length ? wanted.map(id => model.flows.find(f => f.id === id) ?? (() => { throw Error(`Unknown flow: ${id}`); })()) : withMap ? [] : model.flows;
  const page = path.join(profile, 'page.html'), outDir = path.join(path.resolve(folder), 'flows');
  fs.writeFileSync(page, `<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body>${html}</body></html>`);
  fs.mkdirSync(outDir, {recursive: true});
  const run = extra => execFileSync(bin, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${profile}`, `--virtual-time-budget=${ScriptBudgetMs}`, ...extra], {encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore']});
  const shoot = (name, hash) => {
    const url = `${pathToFileURL(page).href}#${hash}`;
    const size = run([`--window-size=${MeasureWindow}`, '--dump-dom', url]).match(/data-size="(\d+)x(\d+)"/);
    if (!size) throw Error(`${name}: the page did not report its size`);
    const out = path.join(outDir, `${name}.png`);
    run([`--window-size=${size[1]},${size[2]}`, `--force-device-scale-factor=${Scale}`, `--screenshot=${out}`, url]);
    if (!fs.existsSync(out)) throw Error(`${name}: no screenshot written`);
  };
  if (withMap) { shoot('map', 'image=1'); console.log(`![${model.title}](flows/map.png)\n`); }
  for (const f of flows) {
    shoot(f.id, `flow=${encodeURIComponent(f.id)}&image=1`);
    console.log(`### ${f.title}\n\n![${f.title}](flows/${f.id}.png)\n\n${stepList(f)}\n`);
  }
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { fs.rmSync(profile, {recursive: true, force: true}); }
