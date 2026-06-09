# Tier 2 — Multi-Page Local-Service Site (template)

Multi-page local-service marketing site template (home / services / about / book / contact) with booking form, Google-reviews surface, JSON-LD local SEO, and OG image generation. Sample vertical is dental. Fill `src/lib/site.ts` and the `{{TOKENS}}` in `src/app/**`. See TEMPLATE.md.

Built with **Next.js** (React) for multi-page routing, fast performance, and **local SEO** (metadata, sitemap, structured data).

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, services preview, credibility |
| `/services` | Routine cleaning, implants, dentures, braces |
| `/about` | Practice story, lead provider, differentiators |
| `/book` | Appointment request form |
| `/contact` | Phone, hours, location |

## Primary actions

- **Call now:** phone from `site.phoneDisplay` — prominent in header and CTAs
- **Book appointment:** `/book` form posts to `/api/appointments`

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com), Netlify, or any Node host.

### Link previews (Facebook, iMessage, texts)

Set **`NEXT_PUBLIC_SITE_URL`** in Vercel to your live URL (e.g. `https://YOUR-SITE.vercel.app`). Without this, share cards may show the wrong image or title.

After deploy, refresh Facebook’s cache: [Sharing Debugger](https://developers.facebook.com/tools/debug/) — paste your URL and click **Scrape Again**.

### Before launch

1. Update `src/lib/site.ts` with your real street address and zip.
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain when you add one.
2. Connect appointment API to email or practice management (see `src/app/api/appointments/route.ts`).
3. Add Google Business Profile and verify `schema.org` address matches listing.
4. Add more photos to `public/images/` (see `public/images/README.md`). Team hero is already used for social previews.

## SEO

- Per-page titles and descriptions
- Canonical URLs and Open Graph tags
- `sitemap.xml` and `robots.txt`
- JSON-LD `Dentist` local business schema

## Note on React Native

This project uses **React on the web** (Next.js), which is the standard choice for dentist websites with Google/local SEO. **React Native** is for iOS/Android apps. If you need a mobile app later, you can share branding and copy from `src/lib/site.ts`.
