import assert from 'node:assert/strict';
import test from 'node:test';
import express from 'express';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { config } from '../config.js';
import { domainRouter } from './domains.js';

test('domain checks keep extension order and never claim an unconfigured live result', async (t) => {
  const originalAccountId = config.cloudflareAccountId;
  const originalApiToken = config.cloudflareApiToken;
  config.cloudflareAccountId = '';
  config.cloudflareApiToken = '';

  const app = express();
  app.use(express.json());
  app.use('/api/domains', domainRouter);
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    config.cloudflareAccountId = originalAccountId;
    config.cloudflareApiToken = originalApiToken;
    return new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  });

  const origin = `http://127.0.0.1:${server.address().port}`;
  const invalidResponse = await fetch(`${origin}/api/domains/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  assert.equal(invalidResponse.status, 400);

  const response = await fetch(`${origin}/api/domains/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'v4soft', extensions: ['.com', '.co', '.pk'] })
  });
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.liveChecked, false);
  assert.equal(result.checkedAt, null);
  assert.equal(result.message, 'Live registrar is not configured');
  assert.deepEqual(result.domains.map(({ name, status, reason, registrationCost }) => ({ name, status, reason, registrationCost })), [
    { name: 'v4soft.com', status: 'ask', reason: 'provider_unavailable', registrationCost: null },
    { name: 'v4soft.co', status: 'ask', reason: 'unsupported_extension', registrationCost: null },
    { name: 'v4soft.pk', status: 'ask', reason: 'unsupported_extension', registrationCost: null }
  ]);
});
