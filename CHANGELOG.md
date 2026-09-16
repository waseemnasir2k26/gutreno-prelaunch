# Changelog

All notable changes to this project are documented in this file.

## [2026.09] - 2026-09-16

- Maintenance review of gutreno-prelaunch — a static coming-soon landing page for GutReno.com, a gut-health and microbiome education brand, built as plain HTML + CSS + one JS file with no build step.
- Status: public, last functional change 2026-04-25 (copyright year bump). Ships `index.html`, `styles.css`, `main.js` email-capture handler, SVG logo and favicon, `robots.txt`, `sitemap.xml`, and a `vercel.json` with caching and security headers. Intended deploy target is Vercel; the README documents pointing GutReno.com at Vercel DNS but states no currently live URL.
- Reviewed September 2026: docs refreshed, `## Status` line added to README, changelog started, versioned as v2026.09. Page markup, styles and scripts untouched.
- Known gaps: the capture form still posts to `https://formspree.io/f/REPLACE_WITH_FORM_ID`, so it runs in the README's documented placeholder mode (submissions kept in `localStorage`) and no email actually reaches anyone until a real form ID is set; no LICENSE file; no CHANGELOG before this release; no package.json, so no dependency or version manifest to track.
