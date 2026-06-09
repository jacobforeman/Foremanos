# Tier 3 — Ecommerce Storefront · Fill Manifest

**Use when:** primary action is **buy a product online** — real catalog, payment,
inventory, order management. Retail, apparel/drops, makers of physical goods.

**Stack:** Next.js 16 + TS + Prisma/Postgres + Stripe + JWT admin auth.
**Deploy:** Node host + Postgres + Stripe account.

> ⚠️ **Next.js 16 has breaking changes from earlier versions.** Read
> `node_modules/next/dist/docs/` for the installed version before writing code.
> See this repo's `AGENTS.md`. Do not assume Tier-1/Tier-2 (Vite / Next 15)
> conventions apply here.

## Brand / store identity
The store name lives in the **database** (`SiteSettings`), editable two ways:
1. **Seed default** — `prisma/seed.ts` (`storeName`) and the offline fallback in
   `src/lib/mock-catalog.ts`. Both ship as `"Your Store"`.
2. **At runtime** — admin → **Settings** page writes `SiteSettings`.
Static `<title>` fallback is in `src/app/layout.tsx` (marked REPLACE).

## Catalog
- `prisma/seed.ts` `MOCK_TEES[]` — sample products (`slug, name, description,
  priceCents, stock, sortOrder, images[]`). Replace with the client's real products.
- Product images: `public/mock-drop/*.png` — replace with real photos (keep paths or
  update the seed URLs).
- Drop intro video: `public/p-shop-animation*.{mp4,webm}` — **sample brand asset**,
  swap or remove (referenced in `src/components/gate-logo-animation.tsx`).

## Environment (`.env.example` → host env, never the repo)
| Var | Note |
|-----|------|
| `DATABASE_URL` | Postgres connection string |
| `SESSION_SECRET` | long random string; required (auth throws if unset) |
| `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | **test mode** until approved |
| `STRIPE_WEBHOOK_SECRET` | from Stripe CLI/dashboard; webhook verifies signatures |
| `DROP_PASSWORD` | storefront gate — ships `test101`, **MUST change** |
| `ADMIN_PASSWORD` | admin login — ships `admin`, **MUST change** |

The shipped `DROP_PASSWORD`/`ADMIN_PASSWORD` are dev defaults. Treat them as
compromised — rotate before anything leaves localhost.

## Bring-up
```
docker compose up -d            # Postgres
npm install
npm run db:migrate && npm run db:seed
npm run dev                     # or: npm run build
```

## Approval gate — HARD. Operator sign-off required before any of:
- Connecting live Stripe keys / leaving Stripe **test mode**.
- Provisioning or migrating a **production** DB (holds customer PII + orders).
- Setting live `ADMIN_PASSWORD` / `DROP_PASSWORD` / `SESSION_SECRET`, or exposing
  `/admin` publicly.
- Editing `src/lib/auth.ts`, `src/app/api/checkout/*`, or
  `src/app/api/webhooks/stripe/*`.
- Any `prisma/migrations` change.

Autonomous generation may scaffold and fill this tier. It must **not** flip any of
the above to live without a human in the loop. Do not weaken the existing guards
(secrets that throw when unset, signature-verified webhooks).
