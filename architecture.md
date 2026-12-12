# V4 Softronic architecture

## Stack and structure

This is a JavaScript full-stack website: React 19 + Vite in `client/`, Express in `server/`, and Mongoose models for MongoDB Atlas. Public projects and articles are file-backed in `client/src/data/`. Express owns API routes, applies Helmet, CORS, rate limiting and validation, reuses MongoDB connections, and exposes a health endpoint.

Build-time route prerendering is handled by `scripts/prerender.mjs`. It writes route HTML with meaningful headings, descriptions and canonical/Open Graph metadata, along with `sitemap.xml` and `robots.txt`, under `dist/client`. Vite copies the static `client/public/manus-routes.json` manifest into the build output. The browser app adds client-side navigation and interactive state on top.

On Vercel, `dist/client` is deployed as static output and `api/[...path].js` exports the Express app as a Node.js Function for `/api/*`. The function import does not start a listener. Locally, `server/src/index.js` starts Express and attaches Vite middleware in development or serves the build in production. Mongoose connection attempts are shared while pending and the connected client is reused across warm function invocations.

## Design direction

- **Design movement:** quiet luxury editorial with a tactile studio-workbench feel.
- **Core principles:** warm clarity, evidence over hype, generous rhythm, and purposeful interaction.
- **Color philosophy:** ivory lowers visual noise, charcoal keeps long copy readable, bronze signals craft and momentum, while teal marks actions and successful states.
- **Layout paradigm:** offset editorial bands, bento work surfaces, and asymmetric hero compositions rather than one centered marketing column.
- **Signature elements:** bronze-to-teal gradient surfaces, fine hairline borders with soft shadows, and restrained CSS 3D plates/rings that explain a concept instead of decorating every card.
- **Interaction philosophy:** calm by default; clicks and state changes have feedback, hover stays silent, and every interaction remains usable with keyboard and reduced-motion preferences.
- **Animation:** 180–420ms ease-out transitions, subtle cursor tilt only on pointer-capable devices, paused with `prefers-reduced-motion` or the site Reduce motion switch.
- **Typography system:** Poppins for compact, confident headings; Inter for readable body copy and utility labels. Headlines use tight tracking and `clamp()` sizing; body copy stays at 16px minimum.
- **Brand essence:** a design and engineering partner for growing brands that need trust before the first call. Personality: thoughtful, capable, grounded.
- **Brand voice:** direct, useful, and evidence-led. Example lines: “Websites that earn trust before the first call.” “Clear decisions, thoughtful craft and measurable outcomes.”
- **Wordmark & logo:** use `client/public/assets/logo.webp` as supplied, without recoloring; its white background is retained. Replace it with a transparent PNG/SVG if one becomes available.
- **Signature brand color:** teal `#15857F`, used for action states and the moment a visitor knows something worked.

## Delivery notes

Real team values (logo, hours, WhatsApp, verified results, Cloudflare credentials and FX rate) remain environment/config concerns. Sample numbers and sample client/project content are labelled in UI and captured in `TODO.md`.
