import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config, serverStatus } from './config.js';
import { connectDatabase } from './database.js';
import { inquiryRouter, registerInquiryRoutes } from './routes/inquiries.js';
import { domainRouter } from './routes/domains.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
export const app = express();
let dbReady = false;

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false, frameguard: false }));
app.use(cors({ origin: config.clientOrigin, methods: ['GET', 'POST'], credentials: false }));
app.use(express.json({ limit: '32kb' }));
app.use(rateLimit({ windowMs: 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', async (_req, res, next) => {
  try {
    dbReady = await connectDatabase();
    return res.json({
      ok: true,
      service: 'v4-softronic',
      database: dbReady ? 'connected' : 'not-configured-or-waking',
      ...serverStatus()
    });
  } catch (error) {
    return next(error);
  }
});

const databaseRoutes = new Set(['/leads', '/slots', '/bookings', '/subscribe']);
app.use('/api', async (req, res, next) => {
  if (!databaseRoutes.has(req.path)) return next();
  try {
    dbReady = await connectDatabase();
    return next();
  } catch (error) {
    return next(error);
  }
});

registerInquiryRoutes({ databaseReady: () => dbReady });
app.use('/api', inquiryRouter);
app.use('/api/domains', domainRouter);

app.use((error, _req, res, _next) => {
  console.error('[api]', error);
  res.status(error.status || 500).json({
    code: error.code || 'SERVER_ERROR',
    message: error.status === 502 ? 'The public record provider is unavailable.' : 'Something went wrong. Please try again.'
  });
});

export async function startLocal() {
  if (config.nodeEnv !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      configFile: path.join(rootDir, 'client/vite.config.js'),
      root: path.join(rootDir, 'client'),
      server: { middlewareMode: true, hmr: false },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.join(rootDir, 'client/index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (error) {
        vite.ssrFixStacktrace(error);
        next(error);
      }
    });
  } else {
    const dist = path.join(rootDir, 'dist/client');
    app.use((req, res, next) => {
      if (req.method === 'GET') {
        const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
        const routeFile = cleanPath ? path.join(dist, cleanPath, 'index.html') : path.join(dist, 'index.html');
        if (fs.existsSync(routeFile)) return res.sendFile(routeFile);
      }
      return next();
    });
    app.use(express.static(dist));
    app.get('*', (req, res) => {
      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const routeFile = cleanPath ? path.join(dist, cleanPath, 'index.html') : path.join(dist, 'index.html');
      const fallback = path.join(dist, 'index.html');
      const notFound = path.join(dist, '404.html');
      if (fs.existsSync(routeFile)) return res.sendFile(routeFile);
      if (fs.existsSync(notFound) && cleanPath) return res.status(404).sendFile(notFound);
      if (fs.existsSync(fallback)) return res.status(200).sendFile(fallback);
      return res.status(404).send('Not found');
    });
  }

  return app.listen(config.port, '0.0.0.0', () => console.log(`[web] listening on ${config.port}`));
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  startLocal().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

export default app;
