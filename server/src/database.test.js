import test from 'node:test';
import assert from 'node:assert/strict';
import { createDatabaseConnector } from './database.js';

test('database connector skips connection when no URI is configured', async () => {
  let connectCalls = 0;
  const ensureConnection = createDatabaseConnector({
    getUri: () => '',
    isConnected: () => false,
    connect: async () => { connectCalls += 1; }
  });

  assert.equal(await ensureConnection(), false);
  assert.equal(connectCalls, 0);
});

test('database connector shares concurrent connection attempts and reuses a connected client', async () => {
  let connected = false;
  let connectCalls = 0;
  const ensureConnection = createDatabaseConnector({
    getUri: () => 'mongodb://test.invalid/test',
    isConnected: () => connected,
    connect: async (uri, options) => {
      connectCalls += 1;
      assert.equal(uri, 'mongodb://test.invalid/test');
      assert.equal(options.serverSelectionTimeoutMS, 5000);
      await new Promise((resolve) => setTimeout(resolve, 5));
      connected = true;
    }
  });

  const results = await Promise.all([ensureConnection(), ensureConnection(), ensureConnection()]);
  assert.deepEqual(results, [true, true, true]);
  assert.equal(await ensureConnection(), true);
  assert.equal(connectCalls, 1);
});

test('database connector permits retry after a failed connection', async () => {
  let connectCalls = 0;
  let connected = false;
  const ensureConnection = createDatabaseConnector({
    getUri: () => 'mongodb://test.invalid/test',
    isConnected: () => connected,
    connect: async () => {
      connectCalls += 1;
      if (connectCalls === 1) throw new Error('test failure');
      connected = true;
    },
    onUnavailable: () => {}
  });

  assert.equal(await ensureConnection(), false);
  assert.equal(await ensureConnection(), true);
  assert.equal(connectCalls, 2);
});
