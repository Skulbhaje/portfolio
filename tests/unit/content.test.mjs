import test from 'node:test';
import assert from 'node:assert/strict';
import { learningResources, resourceCategories, resourceRoute, resourcePdfUrl, resourceSize } from '../../src/content/resources.ts';
import { themes, accents, defaults } from '../../src/lib/themes.ts';
import { nav } from '../../src/content/navigation.ts';

test('learning catalogue has unique safe slugs and PDF filenames', () => {
  assert(learningResources.length > 0);
  assert.equal(new Set(learningResources.map(resource => resource.slug)).size, learningResources.length);
  assert.equal(new Set(learningResources.map(resource => resource.filename)).size, learningResources.length);
  for (const resource of learningResources) {
    assert.match(resource.slug, /^[a-z0-9-]+$/);
    assert.match(resource.filename, /^[a-zA-Z0-9_-]+\.pdf$/);
    assert(resource.pages > 0 && resource.bytes > 0);
    assert(resourceCategories.includes(resource.category));
    assert.equal(resourceRoute(resource), '/learning/resources/' + resource.slug + '/');
  }
});

test('PDF URL and byte formatting respect deployment configuration', () => {
  const former = process.env.NEXT_PUBLIC_BASE_PATH;
  try {
    const resource = learningResources[0];
    process.env.NEXT_PUBLIC_BASE_PATH = '/portfolio';
    assert.equal(resourcePdfUrl(resource), '/portfolio/learning-pdfs/' + resource.filename);
    process.env.NEXT_PUBLIC_BASE_PATH = '';
    assert.equal(resourcePdfUrl(resource), '/learning-pdfs/' + resource.filename);
    assert.equal(resourceSize(1024), '1 KB');
    assert.equal(resourceSize(1024 * 1024), '1.0 MB');
  } finally {
    if (former === undefined) delete process.env.NEXT_PUBLIC_BASE_PATH;
    else process.env.NEXT_PUBLIC_BASE_PATH = former;
  }
});

test('navigation routes are unique and slash-terminated', () => {
  const hrefs = nav.map(link => link.href);
  assert.equal(new Set(hrefs).size, hrefs.length);
  for (const link of nav) {
    assert(link.label.trim());
    assert.match(link.href, /^\/[a-z0-9-]+\/$/);
  }
  assert(hrefs.includes('/writing/'));
  assert(hrefs.includes('/learning/'));
});

test('default theme references a real theme and colours are valid', () => {
  assert(themes.some(theme => theme.id === defaults.theme));
  assert.equal(new Set(themes.map(theme => theme.id)).size, themes.length);
  for (const theme of themes) for (const color of [theme.bg, theme.surface, theme.ink, theme.accent]) {
    assert.match(color, /^#[\da-f]{3,6}$/i);
  }
  for (const accent of accents) {
    assert.match(accent.light, /^#[\da-f]{6}$/i);
    assert.match(accent.dark, /^#[\da-f]{6}$/i);
  }
});
