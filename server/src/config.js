import 'dotenv/config';

const fxUsdPkr = process.env.FX_USD_PKR ? Number(process.env.FX_USD_PKR) : null;

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  mongoUri: process.env.MONGODB_URI || '',
  cloudflareAccountId: process.env.CLOUDFLARE_ACCOUNT_ID || '',
  cloudflareApiToken: process.env.CLOUDFLARE_API_TOKEN || '',
  fxUsdPkr: Number.isFinite(fxUsdPkr) && fxUsdPkr > 0 ? fxUsdPkr : null,
  fxUpdatedAt: process.env.FX_UPDATED_AT || null,
  emailApiUrl: process.env.EMAIL_API_URL || '',
  emailApiKey: process.env.EMAIL_API_KEY || ''
};

export function serverStatus() {
  return {
    providerConfigured: Boolean(config.cloudflareAccountId && config.cloudflareApiToken),
    fxConfigured: Boolean(config.fxUsdPkr),
    emailConfigured: Boolean(config.emailApiUrl && config.emailApiKey)
  };
}
