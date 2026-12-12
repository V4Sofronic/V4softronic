import 'dotenv/config';

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  publicOrigin: process.env.PUBLIC_ORIGIN || '',
  mongoUri: process.env.MONGODB_URI || '',
  cloudflareAccountId: process.env.CLOUDFLARE_ACCOUNT_ID || '',
  cloudflareApiToken: process.env.CLOUDFLARE_API_TOKEN || '',
  fxUsdPkr: process.env.FX_USD_PKR ? Number(process.env.FX_USD_PKR) : null,
  fxUpdatedAt: process.env.FX_UPDATED_AT || null,
  emailApiUrl: process.env.EMAIL_API_URL || '',
  emailApiKey: process.env.EMAIL_API_KEY || '',
  whatsappNumber: process.env.WHATSAPP_NUMBER || '923294574521',
  openingHours: process.env.OPENING_HOURS || 'Mon-Thu 10:00-19:00; Fri 10:00-13:00,15:00-19:00; Sat 11:00-17:00; Sun Closed'
};

export function serverStatus() {
  return {
    providerConfigured: Boolean(config.cloudflareAccountId && config.cloudflareApiToken),
    fxConfigured: Boolean(config.fxUsdPkr),
    emailConfigured: Boolean(config.emailApiUrl && config.emailApiKey)
  };
}
