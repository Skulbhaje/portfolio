import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSourcePolicy } from '../../scripts/lib/source-policy.mjs';

test('accepts typed content and client interaction', () => {
  const source = "'use client'; export function format(value: unknown) { return String(value); }";
  assert.deepEqual(checkSourcePolicy('src/components/example.tsx', source), []);
});

test('rejects runtime routes, middleware and server actions', () => {
  for (const file of ['src/app/api/test/route.ts', 'src/app/data/route.ts', 'src/app/route.ts', 'src/middleware.ts', 'proxy.ts']) {
    assert(checkSourcePolicy(file, 'export const GET = () => null').some(issue => issue.rule === 'static-export'), file);
  }
  assert(checkSourcePolicy('src/app/example/page.tsx', "export async function action(){ 'use server'; }").some(issue => issue.rule === 'static-export'));
});

test('rejects type escape hatches and dynamic code', () => {
  const source = '// @ts-ignore\nconst a: any = 1; eval("x"); new Function("return 1");';
  const rules = checkSourcePolicy('src/lib/example.ts', source).map(issue => issue.rule);
  for (const rule of ['type-suppression', 'explicit-any', 'dynamic-code']) assert(rules.includes(rule), rule);
});

test('blocks arbitrary raw HTML and allows only existing fixed boot expression', () => {
  const unsafe = 'const X = () => <div dangerouslySetInnerHTML={{__html:content}} />';
  assert(checkSourcePolicy('src/app/layout.tsx', unsafe).some(issue => issue.rule === 'raw-html'));
  const fixed = 'const boot = "fixed"; const X = () => <script dangerouslySetInnerHTML={{__html:boot}} />';
  assert.deepEqual(checkSourcePolicy('src/app/layout.tsx', fixed), []);
  assert(checkSourcePolicy('src/components/example.tsx', fixed).some(issue => issue.rule === 'raw-html'));
  for (const unsafeBoot of [
    'const boot = input; const X = () => <script dangerouslySetInnerHTML={{__html:boot}} />',
    'const boot = "fixed"; const X = () => <div dangerouslySetInnerHTML={{__html:boot}} />',
  ]) assert(checkSourcePolicy('src/app/layout.tsx', unsafeBoot).some(issue => issue.rule === 'raw-html'));
});

test('detects syntax error without scanning arbitrary tutorial words as code', () => {
  assert(checkSourcePolicy('src/lib/bad.ts', 'const x = ;').some(issue => issue.rule === 'syntax'));
  assert.deepEqual(checkSourcePolicy('src/content/note.ts', 'const text = "Examples: any, eval(), use server";'), []);
});
