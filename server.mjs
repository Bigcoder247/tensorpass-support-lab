import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const readJson = async (name) => JSON.parse(await fs.readFile(path.join(ROOT, 'data', name), 'utf8'));

export function searchHelpDocs(query, docs) {
  const normalizedQuery = String(query ?? '').trim().toLowerCase();
  const words = normalizedQuery.split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return docs
    .map((doc) => {
      const question = doc.question.toLowerCase();
      const answer = doc.answer.toLowerCase();
      const source = doc.source.toLowerCase();
      const score = words.reduce((total, word) => total
        + (question.includes(word) ? 4 : 0)
        + (answer.includes(word) ? 1 : 0)
        + (source.includes(word) ? 0.25 : 0), 0);
      return {
        ...doc,
        score: score
          + (question.includes(normalizedQuery) ? 5 : 0)
          + (answer.includes(normalizedQuery) ? 2 : 0),
      };
    })
    .filter((doc) => doc.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .slice(0, 5);
}

export async function checkWalletStatus(surface, statusData) {
  statusData ??= await readJson('wallet-status.json');
  const needle = String(surface ?? '').toLowerCase();
  if (!needle || needle === 'all' || needle === 'status') return statusData.statuses;
  return statusData.statuses.filter((item) => item.surface.toLowerCase().includes(needle) || needle.includes(item.surface.toLowerCase().split(' / ')[0]));
}

export async function createBugReport(input) {
  const fields = ['title', 'severity', 'environment', 'steps', 'expected', 'actual', 'workaround'];
  const report = Object.fromEntries(fields.map((field) => [field, String(input?.[field] ?? '').trim()]));
  if (fields.some((field) => !report[field])) throw new Error(`${fields.join(', ')} are required`);
  return {
    reportId: `DEMO-${Date.now().toString(36).toUpperCase()}`,
    ...report,
    status: 'draft-for-review',
    note: 'Demo output only. Review, remove secrets, and reproduce before opening a public issue.',
  };
}

export async function buildServer() {
  const docs = await readJson('faqs.json');
  const server = new McpServer({ name: 'tensorpass-support-lab', version: '0.1.0' });
  server.tool('search_help_docs', 'Search the Support Lab knowledge base. Returns ranked FAQ matches with source links.', { query: z.string().min(1) }, async ({ query }) => {
    const results = searchHelpDocs(query, docs);
    return { content: [{ type: 'text', text: JSON.stringify({ results }, null, 2) }] };
  });
  const walletTool = async ({ surface }) => {
    const result = await checkWalletStatus(surface);
    return { content: [{ type: 'text', text: JSON.stringify({ result }, null, 2) }] };
  };
  server.tool('check_wallet_status', 'Check the documented AI Wallet browser and device guidance. Use all for Chrome, Firefox, iPhone and Android.', { surface: z.string().min(1) }, walletTool);
  server.tool('check_wallet', 'Check the documented AI Wallet browser and device guidance. Use all for Chrome, Firefox, iPhone and Android.', { surface: z.string().min(1) }, walletTool);
  server.tool('create_bug_report', 'Create a structured local draft incident record for review; it does not open a GitHub issue.', {
    title: z.string().min(1), severity: z.string().min(1), environment: z.string().min(1), steps: z.string().min(1),
    expected: z.string().min(1), actual: z.string().min(1), workaround: z.string().min(1),
  }, async (input) => {
    const result = await createBugReport(input);
    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
  });
  return server;
}

export default async function handler(req, res) {
  const requestPath = String(req.url || '/').split('?')[0];
  if (requestPath === '/api/mcp') {
    const { default: mcpHandler } = await import('./api/mcp.mjs');
    return mcpHandler(req, res);
  }
  const file = requestPath === '/' ? 'index.html' : requestPath.replace(/^\//, '');
  const allowed = file === 'index.html' || /^data\/(faqs|tickets|wallet-status)\.json$/.test(file);
  if (!allowed) { res.statusCode = 404; res.end('Not Found'); return; }
  let content = await fs.readFile(path.join(ROOT, file), file === 'index.html' ? 'utf8' : undefined);
  if (file === 'index.html') {
    const siteKey = process.env.TENSORPASS_SITE_KEY || '';
    content = content.replaceAll('__TENSORPASS_SITE_KEY__', siteKey).replaceAll('aiconnect-chat variant="inline" ', `aiconnect-chat variant="inline" site-key="${siteKey}" `);
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', file.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/html; charset=utf-8');
  res.end(content);
}

