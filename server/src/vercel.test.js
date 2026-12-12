import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import app from '../../api/[...path].js';
import { config } from './config.js';

test('Vercel function entry routes health and API requests through Express', async (t) => {
  const originalMongoUri = config.mongoUri;
  config.mongoUri = '';

  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    config.mongoUri = originalMongoUri;
    return new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  });

  const address = server.address();
  const origin = `http://127.0.0.1:${address.port}`;
  const healthResponse = await fetch(`${origin}/api/health`);
  assert.equal(healthResponse.status, 200);
  assert.deepEqual(await healthResponse.json(), {
    ok: true,
    service: 'v4-softronic',
    database: 'not-configured-or-waking',
    providerConfigured: false,
    fxConfigured: false,
    emailConfigured: false
  });

  const domainResponse = await fetch(`${origin}/api/domains/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  assert.equal(domainResponse.status, 400);
  assert.equal((await domainResponse.json()).code, 'INVALID_DOMAIN_QUERY');
});
