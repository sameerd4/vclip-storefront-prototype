import test from 'node:test';
import assert from 'node:assert/strict';
import { FALLBACK_STOREFRONT, normalizeStorefront } from '../src/catalog.js';

test('fallback storefront has two valid collections', () => {
  const catalog = normalizeStorefront(FALLBACK_STOREFRONT);
  assert.equal(catalog.collections.length, 2);
  assert.deepEqual(catalog.collections.map((c) => c.slug), ['san-francisco', 'bay-area']);
});

test('collection slugs must be unique', () => {
  const invalid = structuredClone(FALLBACK_STOREFRONT);
  invalid.collections[1].slug = invalid.collections[0].slug;
  assert.throws(() => normalizeStorefront(invalid), /Duplicate collection slug/);
});

test('clip normalization supplies stable browser-safe fields', () => {
  const catalog = normalizeStorefront(FALLBACK_STOREFRONT);
  const clip = catalog.collections[0].clips[0];
  assert.ok(clip.id);
  assert.ok(clip.image);
  assert.equal(typeof clip.previewUrl, 'string');
  assert.equal(typeof clip.posterUrl, 'string');
});
