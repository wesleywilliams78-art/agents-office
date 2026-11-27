// The one way the office talks to OpenBot: its own command line, one agent, a fixed request on stdin (mcp.mjs and daily.mjs write them).
import path from 'node:path';
import { spawn } from 'node:child_process';

export const AGENT = 'Wilhemina (WhatsApp)'; // the agent's name in OpenBot (renamed from "WhatsApp Orchestrator"); it needs "Local scripts" on
export const CLI = process.env.OPENBOT_CLI || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'OpenBot', 'resources', 'cli', 'openbot-cli.mjs');

export function openbot(request, id, wait, agent = AGENT) { // agent: connectors/openbot-telegram passes "Teddy (Telegram)"
  return new Promise(resolve => {
    const p = spawn(process.execPath, [CLI, 'run', agent, '-', '--wait', '--timeout', wait, '--id', id, '--json'], { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    let out = '', err = '';
    p.stdout.on('data', d => { out += d; }); p.stderr.on('data', d => { err += d; });
    p.on('error', e => resolve({ error: e.message }));
    p.on('close', () => { try { resolve(JSON.parse(out.trim())); } catch { resolve({ error: (err || out || 'no reply').trim().slice(0, 400) }); } });
    p.stdin.end(request);
  });
}
