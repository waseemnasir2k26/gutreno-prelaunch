# Changelog

All notable changes to this project are documented in this file.

## [2026.10] - 2026-10-12

- Public static coming-soon page for GutReno.com (plain HTML/CSS/JS, no build step) with an email-capture form, SEO files and Vercel headers config.
- Reviewed October 2026: only external link in the README is the Formspree placeholder endpoint, which is intentionally not a real form ID. No markup, style or script changes; last functional commit 2026-04-25.
- Known gap still open: the form posts to `https://formspree.io/f/REPLACE_WITH_FORM_ID`, so signups only land in browser localStorage until a real Formspree ID is set.
- No LICENSE file (README makes no license claim); no tests or CI. README appended with the standard 'Work with SkynetLabs' section.

## [2026.09] - 2026-09-16

- Maintenance review of gutreno-prelaunch — a static coming-soon landing page for GutReno.com, a gut-health and microbiome education brand, built as plain HTML + CSS + one JS file with no build step.
- Status: public, last functional change 2026-04-25 (copyright year bump). Ships `index.html`, `styles.css`, `main.js` email-capture handler, SVG logo and favicon, `robots.txt`, `sitemap.xml`, and a `vercel.json` with caching and security headers. Intended deploy target is Vercel; the README documents pointing GutReno.com at Vercel DNS but states no currently live URL.
- Reviewed September 2026: docs refreshed, `## Status` line added to README, changelog started, versioned as v2026.09. Page markup, styles and scripts untouched.
- Known gaps: the capture form still posts to `https://formspree.io/f/REPLACE_WITH_FORM_ID`, so it runs in the README's documented placeholder mode (submissions kept in `localStorage`) and no email actually reaches anyone until a real form ID is set; no LICENSE file; no CHANGELOG before this release; no package.json, so no dependency or version manifest to track.
