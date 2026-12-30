import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { startExportServer } from '../support/export-server.mjs';

let server;
before(async () => { server = await startExportServer(); });
after(async () => { if (server) await server.close(); });

test('existing export verifier passes on the built portfolio', () => {
  const result = spawnSync(process.execPath, ['scripts/verify-export.mjs'], {
    encoding: 'utf8',
    env: { ...process.env, NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio' },
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  console.log(result.stdout.trim());
});

test('core routes and deep links return actual exported HTML', async () => {
  for (const route of ['/', '/work/', '/about/', '/lab/', '/writing/', '/learning/',
    '/learning/resources/', '/learning/resources/react-nextjs/', '/blog/spec-driven-development/', '/hire/', '/resume/', '/engineering/']) {
    const response = await fetch(server.baseUrl + route);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-type'), /^text\/html/, route);
    assert.match(await response.text(), /Shailendra/, route);
  }
});

test('Engineering guide explains the stack, structure, practices, and delivery flow', async () => {
  const response = await fetch(server.baseUrl + '/engineering/');
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const heading of ['Technology choices', 'Project structure', 'Spec-Driven Development',
    'Harness Engineering', 'From change to deployment']) {
    assert.ok(html.includes(heading), 'Missing Engineering guide topic: ' + heading);
  }
});

test('local PDF and worker return usable MIME types and original bytes', async () => {
  const pdf = await fetch(server.baseUrl + '/learning-pdfs/react-nextjs-complete-course.pdf');
  assert.equal(pdf.status, 200);
  assert.match(pdf.headers.get('content-type'), /^application\/pdf/);
  assert.deepEqual(Buffer.from(await pdf.arrayBuffer()), await readFile('public/learning-pdfs/react-nextjs-complete-course.pdf'));
  const worker = await fetch(server.baseUrl + '/pdfjs/pdf.worker.min.mjs', { method: 'HEAD' });
  assert.equal(worker.status, 200);
  assert.match(worker.headers.get('content-type'), /javascript/);
});

test('missing routes and outside-prefix requests are not served', async () => {
  assert.equal((await fetch(server.baseUrl + '/not-a-portfolio-route/')).status, 404);
  assert.equal((await fetch(server.origin + '/package.json')).status, 404);
  assert.equal((await fetch(server.baseUrl + '/%2e%2e%2fpackage.json')).status, 400);
});
