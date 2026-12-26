import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchHelpDocs, createBugReport } from '../support-tools.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const docs = JSON.parse(await fs.readFile(path.join(root, 'data', 'faqs.json'), 'utf8'));

test('search ranks site-key FAQ for a site key question', () => {
  const [match] = searchHelpDocs('site key', docs);
  assert.equal(match.id, 'faq-04');
});

test('search returns a plain-language onboarding result', () => {
  const results = searchHelpDocs('public issue iPhone', docs);
  assert.ok(results.some((result) => result.id === 'faq-14'));
});

test('wallet status returns all four documented surfaces', async () => {
  const statuses = await import('../support-tools.mjs').then(({ checkWalletStatus }) => checkWalletStatus('all', {
    statuses: [{ surface: 'Chrome' }, { surface: 'Firefox' }, { surface: 'iPhone' }, { surface: 'Android' }],
  }));
  assert.equal(statuses.length, 4);
});

test('bug report tool creates a structured unsubmitted draft', async () => {
  const report = await createBugReport({
    title: 'Demo report', severity: 'P2', environment: 'Firefox on Windows', steps: 'Open the page and connect',
    expected: 'Connection succeeds', actual: 'Connection does not complete', workaround: 'Try a clean profile',
  });
  assert.match(report.reportId, /^SUPPORT-/);
  assert.equal(report.status, 'draft-for-review');
  assert.equal(report.environment, 'Firefox on Windows');
});
