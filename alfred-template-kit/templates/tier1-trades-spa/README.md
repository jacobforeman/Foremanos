# Tier 1 — Trades / Local-Service SPA

Mobile-friendly marketing site for QR codes on business cards. Built with React + Vite.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL, then use your phone on the same Wi‑Fi to preview the mobile layout.

## Update content

| What | Where |
|------|--------|
| Phone number | `src/data/content.js` → `PHONE` |
| Services | `src/data/content.js` → `services` |
| Pricing (placeholders today) | `src/data/content.js` → `pricing` |
| Gallery photos | Add images to `public/gallery/` and point `gallery[].src` to `/gallery/your-photo.jpg` |

## Deploy (free options)

Build static files:

```bash
npm run build
```

Upload the `dist/` folder to any static host:

- **Netlify** — drag `dist` onto [app.netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — import the repo or run `npx vercel`
- **GitHub Pages** — enable Pages on the repo, set build output to `dist`

Point your QR code at the live URL (e.g. `https://yourbusiness.com`).

## QR code tip

Generate a QR that links directly to the site. On iOS/Android, the floating **call** button and contact section use `tel:405-000-0000` for one-tap dialing.
