import { Router } from 'express';
import { checkCloudflare, isSupportedExtension, ProviderUnavailableError } from '../services/cloudflare.js';
import { lookupRdap } from '../services/rdap.js';
import { safeSlug, validDomain } from '../validation.js';

export const domainRouter = Router();

function askRows(name, extensions) {
  return extensions.map((extension) => ({ name: `${name}${extension}`, status: 'ask', registrationCost: null, renewalCost: null, reason: 'provider_unavailable' }));
}

domainRouter.post('/check', async (req, res, next) => {
  const name = safeSlug(req.body?.name);
  const extensions = Array.isArray(req.body?.extensions) ? [...new Set(req.body.extensions.map((value) => String(value).toLowerCase()).filter((value) => /^\.[a-z]{2,63}$/.test(value)))].slice(0, 20) : [];
  if (!name || !extensions.length) return res.status(400).json({ code: 'INVALID_DOMAIN_QUERY', message: 'Provide a business name and at least one extension.' });
  const unsupported = extensions.filter((extension) => !isSupportedExtension(extension) || extension === '.pk');
  const supported = extensions.filter((extension) => !unsupported.includes(extension));
  let liveRows = [];
  let providerMessage = '';
  if (supported.length) {
    try { liveRows = await checkCloudflare(supported.map((extension) => `${name}${extension}`)); } catch (error) { if (!(error instanceof ProviderUnavailableError)) providerMessage = 'Live provider unavailable'; else providerMessage = 'Live registrar is not configured'; }
  }
  const rows = [...liveRows, ...askRows(name, unsupported)];
  if (!liveRows.length && supported.length) rows.push(...askRows(name, supported));
  return res.json({ ok: true, domains: rows, checkedAt: new Date().toISOString(), message: providerMessage || 'Registry response received.' });
});

domainRouter.get('/lookup/:domain', async (req, res, next) => {
  const domain = validDomain(req.params.domain);
  if (!domain) return res.status(400).json({ code: 'INVALID_DOMAIN', message: 'That domain name is not valid.' });
  try { return res.json({ ok: true, ...(await lookupRdap(domain)) }); } catch (error) { error.status = 502; return next(error); }
});
