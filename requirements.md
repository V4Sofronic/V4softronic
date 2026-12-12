# Requirements

## Product

Build the V4 Softronic agency website for `/`, `/work`, `/work/:slug`, `/services`, `/process`, `/domains`, `/blog`, `/blog/:slug`, `/about`, `/contact`, and a 404 page. Match the supplied bright ivory/white/bronze/teal direction, support 360px width, and keep public content meaningful in initial HTML.

## Interaction

Include the shared navigation/footer, floating WhatsApp action, silent hover, sound off by default with Calm/Glass/Minimal packs, volume and Reduce motion controls, keyboard-visible focus, good contrast, and CSS/SVG 3D fallbacks without Three.js.

## Content

Use the current site's agency-vs-freelancer comparison and FAQ where available. Keep projects, blog articles, sample results, prices, hours, client names and quotes clearly labelled as sample or TODO until verified by the team. Show all six services including Conversion Strategy.

## API

Implement `POST /api/leads`, `POST /api/bookings`, `GET /api/slots`, `POST /api/subscribe`, `POST /api/domains/check`, `GET /api/domains/lookup/:domain`, and `GET /api/health`. Validate inputs, apply rate limits, honeypot handling, Helmet, CORS limited to `CLIENT_ORIGIN`, UTC booking storage with a unique slot index, and optional HTTPS email API only when configured. Never claim an email was sent without a configured provider.

## Domain checker

Cloudflare Registrar checks availability only, up to 20 FQDNs, server-side. Unsupported extensions and `.pk` return “Ask us”; missing credentials or provider errors never invent availability or prices. Cache for a few minutes. Ownership lookup returns only registration/expiry dates from public RDAP. PKR conversions use `FX_USD_PKR` and `FX_UPDATED_AT` environment values, never a hardcoded rate.

## Validation

Run build, targeted Node tests, HTTP health/manifest checks, and inspect the public route output. Do not claim Lighthouse, Playwright, npm audit or gitleaks results unless actually run.
