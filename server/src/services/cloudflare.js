import { config } from '../config.js';

const SUPPORTED = new Set(['.com', '.net', '.io', '.dev', '.app', '.store']);
const cache = new Map();

export class ProviderUnavailableError extends Error {
  constructor(message = 'Live registrar is not configured') { super(message); this.code = 'PROVIDER_UNAVAILABLE'; }
}

export function isSupportedExtension(extension) {
  return SUPPORTED.has(extension.toLowerCase());
}

export function mapCloudflareResult(item) {
  const reason = item.reason || '';
  const status = item.registrable === true ? 'available' : reason === 'domain_unavailable' ? 'taken' : 'ask';
  const registrationCost = item.pricing?.registration_cost || null;
  const renewalCost = item.pricing?.renewal_cost || null;
  return {
    name: item.name,
    status,
    registrationCost,
    renewalCost,
    currency: item.pricing?.currency || null,
    reason: reason || null,
    pkrRegistration: registrationCost && config.fxUsdPkr ? Number(registrationCost) * config.fxUsdPkr : null,
    pkrRenewal: renewalCost && config.fxUsdPkr ? Number(renewalCost) * config.fxUsdPkr : null,
    fxRate: config.fxUsdPkr,
    fxUpdatedAt: config.fxUpdatedAt
  };
}

export async function checkCloudflare(domains) {
  if (!config.cloudflareAccountId || !config.cloudflareApiToken) throw new ProviderUnavailableError();
  const key = domains.slice().sort().join('|');
  const cached = cache.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.value;
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${config.cloudflareAccountId}/registrar/domain-check`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.cloudflareApiToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ domains })
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.success) throw new Error('Registrar request failed');
  const value = (payload.result?.domains || []).map(mapCloudflareResult);
  cache.set(key, { value, expiresAt: Date.now() + 4 * 60 * 1000 });
  return value;
}
