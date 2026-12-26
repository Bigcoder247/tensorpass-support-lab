import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchHelpDocs } from '../support-tools.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
const readme = await fs.readFile(path.join(root, 'README.md'), 'utf8');
const docs = JSON.parse(await fs.readFile(path.join(root, 'data', 'faqs.json'), 'utf8'));

const employerQuestions = [
  ['What is AI Connect?', 'faq-01'],
  ['What does AI Connect do?', 'faq-01'],
  ['How does AI Connect work?', 'faq-01'],
  ['Does the site need its own provider API key?', 'faq-02'],
  ['What is MCP?', 'faq-09'],
  ['How do I connect ChatGPT?', 'faq-03'],
  ['How do I add AI Connect to WordPress?', 'faq-08'],
];

test('employer product questions map to documented FAQ records', () => {
  for (const [question, expectedId] of employerQuestions) {
    const results = searchHelpDocs(question, docs);
    assert.ok(results.some((result) => result.id === expectedId), `${question} should find ${expectedId}`);
  }
});

test('product routing is checked before generic wallet-connect fallback', () => {
  const buildAnswer = html.slice(html.indexOf('async function buildAnswer'));
  const productGate = buildAnswer.indexOf('if (isInformationalProductQuestion(query)) return productAnswerFromDoc');
  const genericConnect = buildAnswer.indexOf("const special=intentReply(query, supportContext)");
  assert.notEqual(productGate, -1, 'product routing gate is present');
  assert.notEqual(genericConnect, -1, 'generic connect fallback is present');
  assert.ok(productGate < genericConnect, 'product routing must run first');
});

test('provider API-key questions stay inside product intent', () => {
  assert.match(html, /function isProductQuestion\(query\).*api key/);
  assert.match(html, /does \(the \)\?site need\.\*api key/);
});

test('unsupported and personal gates do not call the help-doc tool', () => {
  const gate = html.indexOf("if (intent==='unsupported') return unsupportedReply();");
  const toolError = html.indexOf("if (supportContext.toolError || !Array.isArray(supportContext.docs?.results))");
  assert.notEqual(gate, -1);
  assert.ok(gate < toolError, 'unsupported questions are rejected before tool results are required');
  assert.match(html, /function blockedReply\(\) \{ return .*TensorPass, AI Wallet, and AI Connect/);
});

test('the public site key and one real AI Connect component are configured', () => {
  assert.match(html, /data-site-key="tpk_[^"]+"/);
  assert.match(html, /<aiconnect-chat\b/);
  assert.equal((html.match(/<aiconnect-chat\b/g) || []).length, 1);
  assert.match(html, /mcp="\/api\/mcp"/);
  assert.doesNotMatch(html, /No public TensorPass site key is configured/);
});

test('README matches the current runtime and avoids retired copy', () => {
  assert.match(readme, /npm start/);
  assert.match(readme, /draft for review/);
  assert.match(readme, /AI Connect mode uses the visitor.{0,3} own connected AI account/i);
  assert.doesNotMatch(readme, /screen-recording route|what we know|what to ask next|when to escalate|illustrative demo records/i);
});
