# TODO

- Replace `client/public/assets/logo.webp` with a transparent PNG/SVG if supplied; the current logo has a white background.
- Confirm real WhatsApp number, opening hours and preferred public origin.
- Replace all sample project names, result numbers, prices, hours and quotes with verified approved content.
- Confirm the Cloudflare account ID/token and test the Registrar beta response in a non-production environment.
- Confirm the FX source and populate `FX_USD_PKR` plus `FX_UPDATED_AT`.
- Add a real email API key only if the team wants confirmation emails; current UI does not claim email delivery without it.
- Run Playwright on the final deployed URL and record actual Lighthouse/npm audit/gitleaks results.
