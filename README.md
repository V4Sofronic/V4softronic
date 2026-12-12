# V4 Softronic

A responsive agency website built with React 19, Vite 6, Express 4 and Mongoose. Project and blog content is file-backed; inquiries, bookings and subscriptions use MongoDB when configured.

## Run locally

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:3000`. MongoDB and third-party integrations are configured through environment variables. Without MongoDB, data-writing endpoints return a configuration/waking response rather than reporting a false success.

To run the local production server after building, use `npm run build` followed by `npm start`.

## Build and checks

```bash
npm install
npm run check
npm test
npm run build
```

The build creates prerendered pages, assets, `sitemap.xml` and `robots.txt`; Vite copies the static route manifest from `client/public/` into `dist/client`.

## Deploy to Vercel

The root `vercel.json` builds `dist/client` as static output. Vercel serves the prerendered route pages and assets from its CDN; `api/[...path].js` exposes the existing Express application as a Node.js Function for `/api/*`. The Express app only listens on a port when launched locally.

Use the repository root as the Vercel Root Directory. The build command is `npm run build`, and the output directory is `dist/client` (both are also declared in `vercel.json`). Do not add a catch-all rewrite: the build prerenders every current React Router path, and the catch-all API function owns `/api/*`.

Configure these production Environment Variables in Vercel:

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes for stored inquiries, bookings and subscriptions | MongoDB Atlas connection string; server-side only |
| `CLIENT_ORIGIN` | Recommended | Allowed browser origin, e.g. `https://v4softronic.vercel.app` |
| `PUBLIC_ORIGIN` | Recommended | Canonical URL and sitemap origin, e.g. `https://v4softronic.vercel.app` |
| `NODE_ENV` | Vercel-managed | Vercel sets `production` for production deployments |
| `WHATSAPP_NUMBER` | Optional | Public contact number embedded in the frontend build |
| `OPENING_HOURS` | Optional | Public studio hours embedded in the frontend build |

Optional integrations:

- `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` together enable live registrar checks. Without them, unsupported or unavailable checks remain “Ask us”.
- `FX_USD_PKR` and `FX_UPDATED_AT` provide a real, timestamped PKR conversion. Without a configured rate, the page does not show a guessed conversion.
- `EMAIL_API_URL` and `EMAIL_API_KEY` together enable inquiry confirmation emails. Without them, inquiries are still stored and the API does not claim an email was sent.

Do not set `PORT` on Vercel. Never add `.env` to Git or put database/provider credentials in `VITE_*` variables. Add `MONGODB_URI` in Vercel's server-side Environment Variables and ensure Atlas network access allows the Vercel Function's egress; prefer a static-egress option when available instead of opening the database broadly.

## Environment and integrations

Use `.env.example` as the local variable-name reference. The Cloudflare token and MongoDB URI are server-only. `.pk` and unsupported extensions remain “Ask us”. The current logo is `client/public/assets/logo.webp`, converted from the supplied JPEG without recoloring; its white background is retained. Replace it with a transparent PNG/SVG if one becomes available.
