import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('CI rejects local-only browser bypass before running any checks', () => {
  const result = spawnSync('bash', ['scripts/validate.sh', '--no-browser'], {
    encoding: 'utf8', env: { ...process.env, CI: 'true' },
  });
  assert.ifError(result.error);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Browser checks cannot be skipped in CI/);
  assert(!result.stdout.includes('npm run lint'));
});

test('validation rejects unknown flags instead of silently skipping checks', () => {
  const result = spawnSync('bash', ['scripts/validate.sh', '--skip-tests'], { encoding: 'utf8' });
  assert.ifError(result.error);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Unknown argument/);
});
