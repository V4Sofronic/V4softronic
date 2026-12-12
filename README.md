# V4 Softronic

A bright, responsive agency website for V4 Softronic, built from the supplied PRD and master prompt. The project uses React/Vite in `client/` and Express/Mongoose-ready APIs in `server/`. Public projects and blog articles are file-backed so the site still has useful content if the API is asleep.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`. The server starts without MongoDB or Cloudflare credentials; write actions show a waking/configuration state instead of pretending they succeeded.

## Build and checks

```bash
npm run build
npm run check
npm test
```

The build creates route HTML, `sitemap.xml`, `robots.txt` and `manus-routes.json` under `dist/client`. Configure `PUBLIC_ORIGIN` before a production build if canonical sitemap URLs are required. Deployment instructions were intentionally left out of this README because the supplied deployment guide was explicitly ignored for this task.

## Environment

Secrets belong in `server/.env` or the runtime secret store. Use `.env.example` as the shape. The Cloudflare Registrar token is server-only; `.pk` and unsupported extensions remain “Ask us”. PKR conversion requires `FX_USD_PKR` and `FX_UPDATED_AT`. A real transparent logo can be added as `client/public/assets/logo.png` when the team supplies it.
