import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { startExportServer } from '../support/export-server.mjs';

let server, browser;
before(async () => {
  server = await startExportServer();
  try {
    const executablePath = process.env.HARNESS_CHROMIUM_EXECUTABLE;
    browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
    });
  } catch (error) {
    throw new Error('Chromium launch failed. Run npm run browser:install; see docs/harness.md.', { cause: error });
  }
});
after(async () => {
  try { if (browser) await browser.close(); }
  finally { if (server) await server.close(); }
});

async function journey(run, viewport = { width: 1440, height: 900 }) {
  const context = await browser.newContext({ viewport, acceptDownloads: true });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [], external = [];
    page.on('pageerror', error => errors.push(error.message));
    // No third-party services should be necessary for default visitor journeys.
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.protocol === 'http:' || url.protocol === 'https:') {
        if (url.origin !== server.origin) { external.push(url.origin); await route.abort(); return; }
      }
      await route.continue();
    });
    await run(page);
    assert.deepEqual(errors, [], 'Unexpected browser errors');
    assert.deepEqual(external, [], 'Unexpected request to external service before opt-in');
  } finally { await context.close(); }
}

test('discover featured note, keyboard-open Writing article and return', { timeout: 60000 }, async () => journey(async page => {
  await page.goto(server.baseUrl + '/');
  const first = page.locator('.article-card').first();
  await first.waitFor();
  assert((await first.getAttribute('href')).endsWith('/blog/spec-driven-development/'));
  await page.goto(server.baseUrl + '/writing/');
  const item = page.locator('.article-row').first();
  await item.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('heading', { name: 'Spec-Driven Development: From Requirements to Production', level: 1, exact: true }).waitFor();
  const link = page.locator('.article-prose aside a').filter({ hasText: 'Step 5 — Plan' });
  const anchor = await link.getAttribute('href');
  await link.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(url => url.hash === anchor);
  assert(await page.locator(anchor).isVisible());
  await page.getByRole('link', { name: 'Back to notes', exact: true }).click();
  await page.waitForURL('**/writing/');
  assert(await page.locator('.article-row').count() >= 5);
}));

test('discover and read the Engineering guide on desktop and mobile', { timeout: 60000 }, async () => journey(async page => {
  await page.goto(server.baseUrl + '/');
  const mainNavigation = page.getByRole('navigation', { name: 'Main navigation' });
  assert.equal(await mainNavigation.getByRole('link', { name: 'Engineering', exact: true }).count(), 0);
  await page.goto(server.baseUrl + '/lab/');
  const link = page.getByRole('link', { name: 'Read the engineering guide', exact: true });
  await link.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/engineering/');
  await page.getByRole('heading', { name: 'Inside the portfolio', level: 1, exact: true }).waitFor();
  for (const heading of ['Technology choices', 'Project structure', 'Spec-Driven Development',
    'Harness Engineering', 'From change to deployment']) {
    await page.getByRole('heading', { name: heading, exact: true }).waitFor();
  }
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Page overflow at ' + width);
  }
  await page.evaluate(() => { document.documentElement.dataset.theme = 'plum'; document.documentElement.dir = 'rtl'; });
  assert(await page.evaluate(() => (
    document.documentElement.scrollWidth <= innerWidth + 1 &&
    getComputedStyle(document.querySelector('.engineering-guide code')).direction === 'ltr'
  )), 'RTL layout overflow or technical identifiers changed direction');
}, { width: 1440, height: 900 }));

test('mobile About skills and SDD article stay readable; translation stays opt-in', { timeout: 60000 }, async () => journey(async page => {
  await page.goto(server.baseUrl + '/about/#skills');
  await page.getByRole('heading', { name: 'Technical skills', exact: true }).waitFor();
  assert(await page.locator('.skill-card').count() > 0);
  assert.equal(await page.locator('#technical-skills,.skills-wall').count(), 0);
  await page.goto(server.baseUrl + '/blog/spec-driven-development/');
  await page.locator('.article-flow').first().waitFor();
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Page overflow at ' + width);
  }
  await page.evaluate(() => { document.documentElement.dataset.theme = 'plum'; document.documentElement.dir = 'rtl'; });
  assert(await page.evaluate(() => (
    document.documentElement.scrollWidth <= innerWidth + 1 &&
    getComputedStyle(document.querySelector('.article-code pre')).direction === 'ltr'
  )), 'RTL layout or command direction regressed');
  assert(await page.getByRole('button', { name: 'Change language', exact: true }).isVisible());
}, { width: 390, height: 844 }));

test('view a learning PDF, change page and download unchanged original', { timeout: 90000 }, async () => journey(async page => {
  await page.goto(server.baseUrl + '/learning/resources/');
  const reader = page.locator('a[href$="/learning/resources/react-nextjs/"]').first();
  await reader.click();
  await page.locator('.pdf-paper canvas').waitFor({ timeout: 30000 });
  await page.getByRole('button', { name: 'Next page' }).click();
  await page.locator('.pdf-paper canvas[aria-label*="page 2 of"]').waitFor({ timeout: 30000 });
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: /Download React.js/ }).click();
  const file = await (await downloadPromise).path();
  assert.deepEqual(await readFile(file), await readFile('public/learning-pdfs/react-nextjs-complete-course.pdf'));
}));
