import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

test('portfolio structure has five complete bug-report drafts', () => {
  const files = fs.readdirSync(path.join(root, 'bug-reports')).filter((file) => file.endsWith('.md')).sort();
  assert.deepEqual(files, [
    '01-wallet-will-not-connect-firefox.md',
    '02-chat-not-loading-on-wordpress.md',
    '03-ai-wallet-crashes-on-iphone.md',
    '04-connect-window-closes-too-fast.md',
    '05-site-key-not-working.md',
  ]);
  for (const file of files) {
    const content = read(path.join('bug-reports', file));
    for (const heading of ['## Severity', '## Environment', '## Steps to Reproduce', '## Expected', '## Actual', '## Workaround']) {
      assert.ok(content.includes(heading), `${file} should include ${heading}`);
    }
  }
});

test('help center and monthly insights contain the promised employer-facing evidence', () => {
  const articles = fs.readdirSync(path.join(root, 'help-center')).filter((file) => file.endsWith('.md')).sort();
  assert.equal(articles.length, 3);
  for (const file of articles) assert.match(read(path.join('help-center', file)), /## If this does not work/);
  const insights = read('monthly-insights.md');
  assert.match(insights, /Top five questions/i);
  assert.match(insights, /Two documents that deserve clearer onboarding/i);
  assert.match(insights, /One product-team feature request/i);
});

test('homepage presents one prominent AI Connect path without stale copy', () => {
  const html = read('index.html');
  assert.equal((html.match(/<aiconnect-chat\b/g) || []).length, 1);
  assert.match(html, /class="ai-connect-callout"/);
  assert.match(html, /data-open-ai-connect/);
  assert.match(html, /Connect your AI with AI Connect/);
  assert.match(html, /minimum necessary tool/);
  assert.match(html, /Do not call both support tools/);
  assert.doesNotMatch(html, /LOCAL DEMO|ILLUSTRATIVE DEMO RECORDS|TENSOT/i);
});
