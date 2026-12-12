import mongoose from 'mongoose';
import { config } from './config.js';

export function createDatabaseConnector({ getUri, isConnected, connect, onConnected = () => {}, onUnavailable = () => {} }) {
  let connectionPromise;

  return async function ensureConnection() {
    const uri = getUri();
    if (!uri) return false;
    if (isConnected()) return true;

    if (!connectionPromise) {
      connectionPromise = Promise.resolve()
        .then(() => connect(uri, { serverSelectionTimeoutMS: 5000 }))
        .then(() => {
          onConnected();
          return true;
        })
        .catch(() => {
          onUnavailable();
          return false;
        })
        .finally(() => {
          connectionPromise = undefined;
        });
    }

    return connectionPromise;
  };
}

export const connectDatabase = createDatabaseConnector({
  getUri: () => config.mongoUri,
  isConnected: () => mongoose.connection.readyState === 1,
  connect: (uri, options) => mongoose.connect(uri, options),
  onConnected: () => console.log('[db] connected'),
  onUnavailable: () => console.warn('[db] unavailable; APIs will show waking state')
});
