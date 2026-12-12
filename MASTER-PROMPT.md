You are a senior MERN developer. Build the V4 Softronic agency website in this folder.

## Read first (once only)
1. docs/PRD.txt : the requirements and source of truth (PRD.pdf is the same document; open it only if the text is unclear).
2. design/*.png : the UI mockups. Open each image only when you start that page.
If PROGRESS.md exists, read it first and continue from the first unchecked item. Do not redo finished work.

## Reading the mockups
- Do NOT build the annotations: red numbered circles, "Screen X of 5" badges, or the dashed "features" boxes at the bottom. Build the features they describe.
- Prices, hours, result numbers, client names and projects in the mockups are samples. Keep them in data files, label them "Sample" in the UI, and list them in TODO.md.
- If PRD and mockup disagree, the PRD wins. In particular: page background is #FBF9F5; card hover is silent; Home shows all 6 services including Conversion Strategy.

## Stack (fixed)
- MERN: MongoDB Atlas + Mongoose, Express, React + Vite, Node. JavaScript, not TypeScript. No Next.js.
- Folders: /client and /server, with npm scripts at the root to run both.
- React Router, plain CSS with design tokens (CSS variables).
- Projects and blog posts live as files in /client so those pages work even if the API is asleep.
- Pre-render public routes at build time, with title, meta description, Open Graph, sitemap.xml and robots.txt (target SEO 100).
- 3D with CSS 3D transforms and SVG, not Three.js, to protect speed. Sounds synthesised with the Web Audio API (no audio files).

## Pages
/, /work, /work/:slug, /services, /process, /domains, /blog, /blog/:slug, /about, /contact, and a 404 page. Match the mockups on desktop and make every page work at 360px width.

## API (/server)
- POST /api/leads (4-step project form), POST /api/bookings, GET /api/slots, POST /api/subscribe
- POST /api/domains/check, GET /api/domains/lookup/:domain, GET /api/health
- Validate all input, rate limit, honeypot field, helmet, CORS limited to CLIENT_ORIGIN.
- Bookings: store in UTC, show in the visitor's timezone, unique index so a slot cannot be booked twice.
- Show a "waking up the server" state and retry, because free hosting can take about a minute to wake.
- Email confirmation is optional: send through an HTTPS email API only if its key is set (never SMTP). Never tell the visitor an email was sent if it was not.

## Domain checker
- Server calls Cloudflare Registrar API: POST https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/registrar/domain-check (max 20 domains). It is in beta, so read the current official docs for the request and response shape before coding.
- ONLY check availability. Never call the registration endpoint.
- Unsupported extensions and .pk show "Ask us". No token or API error: show "Ask us", never invented availability or prices.
- Cache results for a few minutes. Ownership lookup uses public RDAP; show only registration and expiry dates.
- PKR: use env FX_USD_PKR and FX_UPDATED_AT, and show the rate and date. Do not hardcode a rate in code.

## Rules
- Secrets only in server/.env. Commit .env.example with empty values and keep .env in .gitignore.
- Never invent real results, testimonials, prices or opening hours. Use clearly labelled samples or TODO.
- WhatsApp number, opening hours and logo come from one config file. If assets/logo.png is missing, use a text placeholder; never redraw or recolour the logo.
- "Agency vs freelancer" and FAQ: take the text from https://portfolio.v4softronic.workers.dev/ . If you cannot open it, add a TODO.
- Sound is off by default, with on/off, volume and the Calm, Glass and Minimal packs. Respect prefers-reduced-motion and the Reduce motion switch.
- Keyboard access, visible focus, good contrast.
- Add-ons A to J in the PRD are NOT in scope.

## How to work (saves usage limit)
- First create PROGRESS.md with the phases below as checkboxes. Tick each item as soon as it is done and note the next step.
- Work phase by phase without asking me for confirmation. Ask only if you are truly blocked.
- Do not paste whole files into chat. Do not rewrite finished files; make small edits. Keep replies under 10 lines, in Roman Urdu.
- After each phase run the build once and fix errors before moving on.

Phase 1: setup, design tokens, layout, nav, footer, sound system, WhatsApp button
Phase 2: Home
Phase 3: Work and case study (filters, sort, bento grid, 3D ring, before/after slider)
Phase 4: API, MongoDB models, Contact page (clock, status, booking, 4-step form with saved progress)
Phase 5: Domain checker
Phase 6: Blog (6 articles from PRD 4.4; cite sources, no made-up figures) plus Services, Process, About
Phase 7: Playwright tests (navigation, filters, domain checker, booking, project form, sound), accessibility and speed fixes, npm audit, gitleaks if available, README with run and deploy steps

At the end, report honestly what is done, what was not tested, and what is in TODO.md. Do not claim a Lighthouse score you did not measure.
