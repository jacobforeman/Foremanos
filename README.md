# Foremanos

Operator-governed website generation. Alfred (the agent) builds client sites from
vetted templates; the operator (Jacob) governs what ships and what goes live.

## What we offer

Three production-grade website templates — tiered by what the business needs to *do* —
plus the rules an agent follows to choose, fill, verify, and hand them off safely.

| Tier | Primary action | Stack | Deploy | Approval gate |
|------|----------------|-------|--------|---------------|
| **1 — Trades SPA** | Call / get a quote | Vite + React 19 (JSX) | Any static host (`dist/`) | Light |
| **2 — Local Service** | Book / be found / build trust | Next.js 15 + TS | Node host / Vercel | Medium |
| **3 — Ecommerce** | Sell products online | Next.js 16 + TS + Prisma/Postgres + Stripe | Node + Postgres + Stripe | **Hard** |

- **Tier 1** — one-page brochure: hero, services, pricing, gallery, click-to-call.
  Fastest to ship; everything per-client lives in one file (`src/data/content.js`).
- **Tier 2** — multi-page marketing site: home/services/about/book/contact, booking
  form, Google-reviews surface, JSON-LD local SEO, OG images. Identity centralized in
  `src/lib/site.ts`. The default bread-and-butter build (sample vertical: dental).
- **Tier 3** — storefront: catalog, product pages, Stripe checkout, signature-verified
  webhooks, JWT admin dashboard (products/orders/settings), gated drop. Handles money,
  auth, a database, and real PII — highest effort, highest risk.

## How it works

Alfred picks a tier by the business's single most important visitor action, copies the
tier into a fresh project (never editing the kit baseline), fills the one primary config
with **verified** facts, replaces placeholder assets, sets env vars on the host, then
verifies (build + a placeholder scan that must come back empty). Nothing publishes or
goes outbound without operator approval — and the gate tightens with what the site can
touch (Tier 3's money/auth/PII path requires explicit human sign-off before going live).

## Governance, in short

- **Never** carry one client's real facts (phones, addresses, geo, reviews) onto another.
- **Never** ship a placeholder (`REPLACE`, `{{TOKEN}}`, stock photo) as fact.
- **Never** commit real secrets — `.env.example` holds placeholders; live keys live on the host.
- **Never** flip Tier 3 to live (real Stripe keys, prod DB, public `/admin`) without operator sign-off.

## Repository layout

```
alfred-template-kit/
├── ALFRED_GENERATION_SPEC.md      ← the brain: tier selection, fill workflow,
│                                     NEVER rules, approval gates, verification
└── templates/
    ├── tier1-trades-spa/          + TEMPLATE.md (fill manifest)
    ├── tier2-local-service/       + TEMPLATE.md
    └── tier3-ecommerce/           + TEMPLATE.md + AGENTS.md (Next 16 notes)
```

Start with [`alfred-template-kit/ALFRED_GENERATION_SPEC.md`](alfred-template-kit/ALFRED_GENERATION_SPEC.md),
then the chosen tier's `TEMPLATE.md`.

## Status

Genericized from three real builds — all client data scrubbed and replaced with
`REPLACE` values and `{{TOKENS}}`. These are clean baselines, not deliverables: every
one needs a fill pass per client.

- Tier 1: single-file config — **build-verified**.
- Tier 2: identity centralized, reviews scrubbed — **typecheck-verified**.
- Tier 3: brand/seed genericized — **not build-verified here** (needs Postgres + Next 16);
  verify on a machine with a DB per its `TEMPLATE.md` before relying on it.
