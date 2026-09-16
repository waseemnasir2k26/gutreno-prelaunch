# GutReno — Pre-launch Landing

Static coming-soon page for **GutReno.com** — a gut health and microbiome education platform founded by a practicing colon & rectal surgeon.

## Status

Last reviewed: September 2026 · release v2026.09

Stack: pure HTML + CSS + a small JS handler. No build step. Deployed on Vercel.

## Files

```
index.html      # single page
styles.css      # design system + sections
main.js         # email capture handler (with placeholder fallback)
favicon.svg     # Rx mark, forest tile
logo.svg        # full GutReno wordmark with custom Rx
robots.txt
sitemap.xml
vercel.json     # caching + security headers
```

## Brand

| Token | Hex | Use |
|---|---|---|
| Forest | `#2d4a3e` | Primary, headlines, logo |
| Mint | `#7ec8a0` | Accent / underline |
| Sage | `#c8ddd5` | Soft surfaces, badges |
| Cream | `#f5f2ed` | Page background |
| Ink | `#1a1a1a` | Body text |

Type: Cormorant Garamond (serif display) + Inter (sans body).

## Email capture

Form posts to `https://formspree.io/f/REPLACE_WITH_FORM_ID`.

To wire it up:
1. Create a free form at [formspree.io](https://formspree.io) (or any equivalent).
2. Replace `REPLACE_WITH_FORM_ID` in `index.html` with your form ID.
3. Commit + push — Vercel auto-redeploys.

Until that's set, the form runs in **placeholder mode** — submissions are stored in `localStorage` so nothing breaks during demo.

To swap to Mailchimp instead, replace the `<form>` block with the Mailchimp embed snippet.

## Local preview

```bash
npx serve .
# or
python -m http.server 8080
```

## Deploy

```bash
vercel --prod
```

## Domain

Point `GutReno.com` A/CNAME to Vercel (`cname.vercel-dns.com`). Add the domain inside the Vercel project settings.

## Editing copy

All copy lives in `index.html`. Search for the section you want and edit. No build, no framework, no CMS — just save and push.
