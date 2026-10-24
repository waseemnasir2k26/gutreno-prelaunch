# gutreno-prelaunch

Static pre-launch page for GutReno, a gut-health education brand: email capture, launch countdown and a founder story block. Plain HTML, CSS and a small JS handler, no build step.

Live: https://gutreno-prelaunch.vercel.app

## Files

`index.html`, `styles.css`, `main.js` (email capture), `favicon.svg`, `logo.svg`, `robots.txt`, `sitemap.xml`, `vercel.json` (caching and security headers).

## Email capture

The form posts to a Formspree placeholder (`REPLACE_WITH_FORM_ID` in `index.html`). Until you replace it, the form runs in placeholder mode and keeps submissions in the visitor's own `localStorage` only, so nothing is collected.

## Run locally

```bash
npx serve .
# or: python -m http.server 8080
```

Demo built by SkynetLabs.
