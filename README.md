# Versalo landing page

A one-page landing page for Versalo, a fictional product that translates Shopify stores into 30 languages in one click.

Live: https://intiligent.github.io/versalo-landing/

## Stack

- [Astro](https://astro.build) — a single static page, no client framework.
- Styles are inlined into the HTML and the only JavaScript is a small inline form handler, so the page loads in one request with no web fonts and no images above the fold.
- GitHub Actions builds the site and publishes it to GitHub Pages on every push to `main`.

## What the page does

- Signup form with name and email. An empty name or an invalid email shows an error next to the field; a valid form shows a success message without reloading the page.
- On a successful signup it runs `window.dataLayer.push({event: "generate_lead", plan: "starter"})`.
- Title, meta description, Open Graph tags (title, description, image) and a canonical link.
- Laid out mobile first; no sideways scrolling at 390 px.

The form does not send data anywhere: Versalo is fictional and the page has no backend.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build into dist/
npm run preview   # serve the build locally
npm run og        # regenerate public/og.png from scripts/og-image.mjs
```

Astro 5 is used so the project builds on Node 22.0 and newer.
