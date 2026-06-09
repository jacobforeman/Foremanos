# Tier 1 — Trades / Local-Service SPA · Fill Manifest

**Use when:** the business's primary action is **call / get a quote**, with no online
booking or payments. Trades, lawn/landscape, cleaning, handyman, detailing, towing.

**Stack:** Vite + React 19 (JSX). **Deploy:** any static host (`dist/`).

## Primary fill surface — ONE file
Everything per-client lives in **`src/data/content.js`**. `App.jsx` reads it; do not
hardcode brand there.

| Field | What to put |
|-------|-------------|
| `business.name` | Full brand name (footer, copyright) |
| `business.logoTitle` | Large logo word (e.g. "Acme") |
| `business.logoSub` | Small line under it (e.g. "Lawn & Landscape") |
| `business.badge` | Hero pill (e.g. "Free Estimates") |
| `business.heroLead` | 1–2 sentence hero subhead |
| `business.heroImageAlt` | Alt text for hero background |
| `business.serviceArea` | e.g. "the Oklahoma City metro area" |
| `PHONE` / `PHONE_HREF` | Real number — **replace the `405-000-0000` placeholder** |
| `services[]` | `{ name, icon }` per service (emoji icons) |
| `pricing[]` | `{ name, price, unit, description, featured }` |
| `gallery[]` | `{ src, alt }` — swap Unsplash URLs for files in `public/gallery/` |

## Also edit
- **`index.html`** — `<title>` and `<meta description>` (static; not driven by config).
- **Hero background image** — set in `src/App.css` (`.hero-bg`). Replace with a real
  job photo in `public/`.
- **`public/favicon.svg`** — swap for the client's mark.

## Verify
```
npm install && npm run build      # must emit dist/ with no errors
```
Then run the §6 placeholder scan from the spec — must be empty.

## Approval gate
**Light.** Static, no data capture. Operator reviews filled content for accuracy
before the link goes to a prospect.
