## [2026.10] - 2026-10-12

- Public static coming-soon page for GutReno.com (plain HTML/CSS/JS, no build step) with an email-capture form, SEO files and Vercel headers config.
- Reviewed October 2026: only external link in the README is the Formspree placeholder endpoint, which is intentionally not a real form ID. No markup, style or script changes; last functional commit 2026-04-25.
- Known gap still open: the form posts to `https://formspree.io/f/REPLACE_WITH_FORM_ID`, so signups only land in browser localStorage until a real Formspree ID is set.
- No LICENSE file (README makes no license claim); no tests or CI. README appended with the standard 'Work with SkynetLabs' section.
