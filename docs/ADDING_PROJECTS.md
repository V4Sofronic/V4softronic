# Adding a project

Projects live in `content/projects/`. Each project is one JSON file; the images live under `client/public/projects/<slug>/`. The build validates the content, checks image dimensions, warns about missing files or images over 300 KB, and generates AVIF/WebP responsive variants.

## Add a project

1. Copy `content/projects/_template.json` to `content/projects/<slug>.json`. Keep the filename and `slug` identical, lowercase, and hyphen-separated.
2. Put the cover and any other images in `client/public/projects/<slug>/`. Use names such as `cover.jpg`, `before.jpg`, `after.jpg`, and `gallery-1.jpg`. Use a clear alt description and the real pixel width and height for each image.
3. Fill in the project details from approved source material. `date` is optional; when supplied, use `YYYY-MM`. If omitted, it sorts after dated projects. Don't add guessed results, client names, dates, technologies, or quotes.
4. Set `status` to `published` when the entry is ready for production. Drafts remain available during local development but are excluded from the production bundle, case-study pages, prerender output, and sitemap.
5. Use `featured: true` for the one large Work card. Set `featuredHome: true` for up to three Home cards. Put only measured, proof-backed results in `results`; a verified result needs a `source` note. Set testimonial `permissionGranted` to `true` only with explicit client permission.
6. Run `npm run dev`, then review `/work` and `/work/<slug>`. Run `npm run check`, `npm test`, `npm run build`, and `npm run test:e2e` before publishing.

## Content checklist

- [ ] Client name is approved, or use `Confidential`.
- [ ] Client logo and testimonial have permission.
- [ ] Every image has meaningful alt text and accurate dimensions.
- [ ] Original images are ideally below 300 KB.
- [ ] Dates and stack labels are confirmed, not inferred.
- [ ] Numeric results are real, verified, and have a proof note.
- [ ] Before/after images are both present if the slider is used.
- [ ] Only one published project is featured; no more than three are featured on Home.
