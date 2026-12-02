import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOrigins } from '../config/env.js';

test('parseOrigins retains local development origins when unset', () => {
  assert.deepEqual(parseOrigins(undefined), [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:3000',
  ]);
});

test('parseOrigins requires an explicit allowlist in production', () => {
  assert.throws(
    () => parseOrigins('', true),
    /CORS_ALLOWED_ORIGINS must be configured with the production storefront origin/
  );
  assert.deepEqual(parseOrigins('https://store.example.com, https://preview.example.com', true), [
    'https://store.example.com',
    'https://preview.example.com',
  ]);
});
