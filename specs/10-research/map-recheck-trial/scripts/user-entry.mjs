#!/usr/bin/env node
// Sends one feedback entry as the user would, by HTTP. usage: node user-entry.mjs <server-log> <log-file> <type> <flowId> <stepId> <targetType> <targetId> <text>
import fs from 'node:fs';

const [serverLog, logFile, type, flowId, stepId, targetType, targetId, text] = process.argv.slice(2);
if (!text) { console.error('usage: node user-entry.mjs <server-log> <log-file> <type> <flowId> <stepId> <targetType> <targetId> <text>'); process.exit(2); }
const url = new URL(fs.readFileSync(serverLog, 'utf8').match(/REVIEW_URL (\S+)/)[1]), token = url.searchParams.get('token');
const headers = {'X-Review-Token': token, 'Content-Type': 'application/json'};
const state = await (await fetch(new URL('/api/state', url), {headers})).json();
const r = await fetch(new URL('/api/feedback', url), {method: 'POST', headers, body: JSON.stringify({type, flowId, stepId, targetType, targetId, text, version: state.version})});
const line = {at: new Date().toISOString(), port: url.port, status: r.status, reply: await r.json(), type, targetType, targetId, text};
fs.appendFileSync(logFile, JSON.stringify(line) + '\n');
console.log(JSON.stringify(line));
