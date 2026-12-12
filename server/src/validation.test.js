import test from 'node:test';
import assert from 'node:assert/strict';
import { safeSlug, validDomain, email, hasHoneypot } from './validation.js';
import { mapCloudflareResult } from './services/cloudflare.js';
import { config } from './config.js';

test('normalizes safe business slugs and rejects invalid domains', () => {
  assert.equal(safeSlug(' V4 Soft!onic '), 'v4softonic');
  assert.equal(validDomain('example.com'), 'example.com');
  assert.equal(validDomain('not a domain'), '');
});

test('validates email and honeypot behavior', () => {
  assert.equal(email('Person@Example.com'), 'person@example.com');
  assert.equal(email('bad'), '');
  assert.equal(hasHoneypot({ honeypot: 'bot' }), true);
  assert.equal(hasHoneypot({ honeypot: '' }), false);
});

test('maps Cloudflare registrar results without inventing prices', () => {
  const available = mapCloudflareResult({ name: 'sample.com', registrable: true, pricing: { currency: 'usd', registration_cost: '8.57', renewal_cost: '8.57' } });
  const taken = mapCloudflareResult({ name: 'sample.net', registrable: false, reason: 'domain_unavailable' });
  assert.equal(available.status, 'available');
  assert.equal(available.registrationCost, 8.57);
  assert.equal(available.currency, 'USD');
  assert.equal(available.pkrRegistration, config.fxUsdPkr ? 8.57 * config.fxUsdPkr : null);
  assert.equal(taken.status, 'taken');
  assert.equal(taken.registrationCost, null);
});

test('preserves zero pricing and rejects invalid registrar amounts', () => {
  const free = mapCloudflareResult({ name: 'free.example', registrable: true, pricing: { currency: 'USD', registration_cost: '0' } });
  const invalid = mapCloudflareResult({ name: 'invalid.example', registrable: true, pricing: { currency: 'USD', registration_cost: 'not-a-price' } });
  assert.equal(free.registrationCost, 0);
  assert.equal(free.pkrRegistration, config.fxUsdPkr ? 0 : null);
  assert.equal(invalid.registrationCost, null);
  assert.equal(invalid.pkrRegistration, null);
});
