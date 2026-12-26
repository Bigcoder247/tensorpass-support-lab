import { checkWalletStatus, createBugReport, searchHelpDocs } from '../support-tools.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const readFaqs = async () => JSON.parse(await fs.readFile(path.join(ROOT, '..', 'data', 'faqs.json'), 'utf8'));
const SUPPORTED_PROTOCOL_VERSIONS = new Set(['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05', '2024-10-07']);
const tools = [
  { name: 'search_help_docs', description: 'Search the TensorPass Support Lab help articles and return documented answers.', inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
  { name: 'check_wallet_status', description: 'Check documented AI Wallet guidance for Chrome, Firefox, iPhone, Android, or all surfaces.', inputSchema: { type: 'object', properties: { surface: { type: 'string' } }, required: ['surface'] } },
  { name: 'create_bug_report', description: 'Create a structured bug-report draft from exact reproduction details.', inputSchema: { type: 'object', properties: { title: { type: 'string' }, severity: { type: 'string' }, environment: { type: 'string' }, steps: { type: 'string' }, expected: { type: 'string' }, actual: { type: 'string' }, workaround: { type: 'string' } }, required: ['title', 'severity', 'environment', 'steps', 'expected', 'actual', 'workaround'] } },
];
async function callTool(name, args = {}) {
  if (name === 'search_help_docs') return { results: searchHelpDocs(args.query, await readFaqs()) };
  if (name === 'check_wallet_status') return { result: await checkWalletStatus(args.surface) };
  if (name === 'create_bug_report') return createBugReport(args);
  throw new Error(`Unknown tool: ${name}`);
}
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, MCP-Protocol-Version, Last-Event-ID');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') { res.statusCode = 405; res.setHeader('Allow', 'POST, OPTIONS'); res.end('Method Not Allowed'); return; }
  try {
    const body = typeof req.body === 'object' && req.body ? req.body : JSON.parse(await new Promise((resolve, reject) => { let raw = ''; req.on('data', (chunk) => { raw += chunk; }); req.on('end', () => resolve(raw)); req.on('error', reject); }));
    if (body.method === 'notifications/initialized') { res.statusCode = 202; res.end(); return; }
    let result;
    let protocolVersion = '2025-06-18';
    if (body.method === 'initialize') {
      const requested = body.params?.protocolVersion;
      protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.has(requested) ? requested : protocolVersion;
      result = { protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'tensorpass-support-lab', version: '1.0.0' }, instructions: 'Use the support tools for documented TensorPass Support Lab answers. Do not invent product behavior or tool results.' };
    }
    else if (body.method === 'tools/list') result = { tools };
    else if (body.method === 'tools/call') result = { content: [{ type: 'text', text: JSON.stringify(await callTool(body.params?.name, body.params?.arguments), null, 2) }] };
    else throw new Error(`Unsupported MCP method: ${body.method}`);
    res.statusCode = 200; res.setHeader('Content-Type', 'application/json'); res.setHeader('MCP-Protocol-Version', protocolVersion); res.end(JSON.stringify({ jsonrpc: '2.0', id: body.id ?? null, result }));
  } catch (error) { res.statusCode = 200; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ jsonrpc: '2.0', id: req.body?.id ?? null, error: { code: -32603, message: error.message } })); }
}
