# Tier 2 — Multi-Page Local-Service Site · Fill Manifest

**Use when:** primary action is **book an appointment** or **find hours/location +
trust**. Dental, medical, legal, salon/spa, accounting, clinics. The default build.

**Stack:** Next.js 15 + TS. **Deploy:** Node host / Vercel. Sample vertical: dental.

## Primary fill surface
**`src/lib/site.ts`** — the `site` object drives every dynamic element (header, footer,
contact, JSON-LD, maps, hours). Replace **every** `REPLACE` value with verified facts:
name, shortName, tagline, description, phone (+ phoneDisplay), email, full address,
maps URLs, geo lat/lng, hours, doctor/provider, ownerNote.

> Geo + address + phone feed the LocalBusiness JSON-LD. Wrong values = wrong Google
> data. Verify against the client's real Google Business Profile.

Also in `site.ts`: `services[]` and `differentiators[]` (sample dental copy — rewrite
per client), `navLinks` (usually leave).

## Secondary fill surface — `{{ }}` tokens
SEO copy and alt text that needs per-client authoring is marked with tokens. After
filling `site.ts`, grep and replace:
```
grep -rn "{{" src --include=*.tsx --include=*.ts
```
Tokens: `{{BUSINESS_NAME}}`, `{{PROVIDER}}`, `{{ADDRESS}}`, `{{PHONE}}`, `{{DOMAIN}}`.
These live inside **string literals** (metadata `description`, `keywords`, `alt=""`,
`robots.txt`). The dynamic JSX already pulls from `site.*`.
⚠️ Never place a `{{TOKEN}}` as JSX *children* (`<p>{{X}}</p>`) — JSX reads `{ }` as an
expression and the build breaks. Use `{site.name}` style there instead.

## Reviews
**`src/data/google-reviews.json`** ships as the empty template (real customers
scrubbed). Paste the client's real Google reviews following
`src/data/IMPORT_GOOGLE_REVIEWS.md`. Use real reviewer first-name/initials only.
Remove any hardcoded sample testimonial in `src/app/page.tsx` once real reviews load.

## Assets & env
- Images: `public/images/` (logo, hero-team, etc.) — see `public/images/README.md`.
- `NEXT_PUBLIC_SITE_URL` — set in `vercel.json` / host env and `src/lib/url.ts`
  fallback. Drives sitemap, robots, OG, canonical.

## Re-vertical (non-dental client)
1. Rewrite `services[]` + `differentiators[]` in `site.ts`.
2. Change the JSON-LD `@type` in `src/components/JsonLd.tsx` (e.g. `Dentist` →
   `MedicalBusiness`, `LegalService`, `HairSalon`, `AccountingService`).
3. Rewrite page hero/body copy in `src/app/*/page.tsx` and the `{{ }}` SEO strings.

## Verify
```
npm install && npx tsc --noEmit && npm run build
```
`next/font/google` fetches at build — a no-network host fails on fonts only
(environmental, not a code defect). Then run the §6 placeholder scan — must be empty.

## Approval gate
**Medium.** Captures contact info (booking form) and publishes a JSON-LD surface that
asserts real-business facts. Operator verifies contact details, address/hours, JSON-LD
truth, and that any reviews shown are genuinely the client's.
