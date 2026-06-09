# Alfred Template Kit — Generation Spec

**Purpose:** three production-grade website templates plus the rules for choosing
and filling them. This is the brain: read it before generating any client site.
You (Alfred) operate these under operator (Jacob) governance and approval — see
**§5 Approval Gates**. Nothing in here overrides a hold from the operator.

---

## 1. The three tiers

| Tier | Template dir | What it is | Stack | Deploy target |
|------|--------------|-----------|-------|---------------|
| **1** | `templates/tier1-trades-spa` | One-page brochure: hero, services, pricing, gallery, click-to-call | Vite + React 19 (JSX) | Static host (Netlify/Vercel/any CDN) |
| **2** | `templates/tier2-local-service` | Multi-page marketing site: home/services/about/book/contact + booking form, Google-reviews surface, JSON-LD local SEO, OG images | Next.js 15 + TS | Node host / Vercel |
| **3** | `templates/tier3-ecommerce` | Storefront: catalog, product pages, Stripe checkout, webhooks, JWT admin dashboard (products/orders/settings), gated drop | Next.js 16 + TS + Prisma/Postgres | Node host + Postgres + Stripe |

Each template has its own `TEMPLATE.md` — the field-by-field fill manifest. **Read
the template's `TEMPLATE.md` before editing it.**

---

## 2. Tier selection — pick by what the business needs to *do*

Ask one question: **what is the single most important action a visitor takes?**

- **"Call me / get a quote"** and the business has no online transactions →
  **Tier 1**. Trades, lawn/landscape, cleaning, handyman, mobile detailing, towing,
  single-location service with no booking system. Floor option, fastest to ship.
- **"Book an appointment / find my hours & location / trust me"** →
  **Tier 2**. Dental, medical, legal, salon/spa, accounting, clinics, any
  appointment-or-reputation-driven local business. The default bread-and-butter
  build. Sample vertical shipped is dental; re-vertical per `TEMPLATE.md`.
- **"Buy a product online"** → **Tier 3**. Retail, apparel/drops, makers selling
  physical goods, anything that needs a cart, payment, inventory, or an admin to
  manage orders. Highest effort and **highest risk** — see §5.

**Edge cases**
- Service business that *also* takes deposits online → Tier 2 + a single Stripe
  checkout link, not the full Tier 3 storefront. Don't reach for Tier 3 unless
  there's a real catalog/inventory/order-management need.
- Restaurant with online ordering → Tier 3 only if true ecommerce; otherwise Tier 2
  + third-party ordering link.
- When genuinely unsure between two tiers, **default to the lower tier and flag the
  upsell to the operator.** Smaller surface = fewer failure modes.

---

## 3. The fill workflow (every build)

1. **Copy** the chosen tier dir to a fresh project folder. Never edit the kit
   originals — they are the clean baseline.
2. **Gather verified facts** about the business: legal name, real phone, address,
   hours, services, domain, and (Tier 2) the real Google Business Profile + reviews.
   *Verified* means sourced, not guessed.
3. **Fill the primary config** (the one place that drives the site):
   - Tier 1 → `src/data/content.js`
   - Tier 2 → `src/lib/site.ts` **then** grep `src` for `{{ }}` tokens (SEO copy /
     alt text that needs per-client authoring) and replace each.
   - Tier 3 → `prisma/seed.ts` (store name + catalog) and/or the admin **Settings**
     page at runtime; product images in `public/mock-drop/`.
4. **Replace placeholder assets** (logos, hero/gallery images, product photos,
   Tier 3 drop video). Stock/Unsplash URLs and zero-images are placeholders.
5. **Set environment variables** (see each `TEMPLATE.md` / `.env.example`).
6. **Verify** (see §6) — build must pass and the placeholder scan must be empty.
7. **Submit to operator for approval** before publish/outbound (§5).

---

## 4. NEVER rules (hard constraints)

These are the failure modes that embarrass the operator in front of a prospect.

- **NEVER carry one business's real facts onto another.** Phone numbers, addresses,
  geo coords, owner/provider names, maps URLs, and **customer reviews** are
  per-client. The templates ship scrubbed; keep them that way. Cloning Business A's
  Google reviews onto Business B is the single worst outcome — don't.
- **NEVER ship a placeholder as fact.** A `REPLACE` value, a `{{TOKEN}}`, a
  `(405) 000-0000` phone, or a stock photo presented as the client's real info is a
  defect. If you can't verify a fact, leave the marker and flag it — don't invent.
- **NEVER hardcode brand/contact outside the config layer.** It all flows from the
  primary config so one edit updates the whole site.
- **NEVER trust training data on framework specifics for Tier 3.** It uses Next.js
  16, which has breaking changes from earlier versions (see its `AGENTS.md`). Read
  `node_modules/next/dist/docs/` for the installed version before writing code.
  Tier 1 is Vite (not Next); Tier 2 is Next 15. Three toolchains — don't mix their
  conventions.
- **NEVER commit real secrets.** `.env.example` files hold placeholders only. Real
  Stripe keys, session secrets, and DB URLs go in the host's env settings, never in
  the repo.

---

## 5. Approval gates (operator governance)

Risk is **not** linear across tiers. The gate tightens with what the site can touch.

**Always requires operator approval (all tiers):**
- Publishing a site live / pointing a domain.
- Any outbound that references a generated site (sending a prospect a link).
- Anything that spends money or commits the operator to a third party.

**Tier 1 — light gate.** Static, no server, no data capture. Operator reviews the
filled content for accuracy before it's sent to a prospect. Low blast radius.

**Tier 2 — medium gate.** Adds a server, a booking form (captures contact info), and
a public SEO/JSON-LD surface that asserts facts about a real business. Operator
verifies: real contact details, real address/hours, that JSON-LD claims are true,
and that any reviews shown are genuinely the client's. Misstated local facts or
fake reviews are reputational and can be legal.

**Tier 3 — HARD gate. Stop and get explicit operator sign-off before any of:**
- Connecting live Stripe keys or going past Stripe **test mode**.
- Provisioning or migrating a production database (it holds customer **PII** and
  **orders**).
- Changing the default `ADMIN_PASSWORD` / `DROP_PASSWORD` / `SESSION_SECRET` to live
  values, or exposing the `/admin` route publicly.
- Editing auth (`src/lib/auth.ts`), checkout (`src/app/api/checkout`), or the Stripe
  webhook (`src/app/api/webhooks/stripe`).
- Any schema migration (`prisma/migrations`).

Tier 3 handles money, authentication, a database, and real people's PII. Autonomous
generation may *scaffold and fill* it; it must **not** flip any of the above to live
without a human in the loop. The template already enforces some of this (secrets
throw if unset; webhooks verify signatures) — do not weaken those.

---

## 6. Verify before handoff

Run per tier, from the project copy (not the kit original):

- **Tier 1:** `npm install && npm run build` → must produce `dist/` with no errors.
- **Tier 2:** `npm install && npx tsc --noEmit` (typecheck) then `npm run build`.
  *Note:* `next/font/google` fetches at build — if the build host has no network it
  fails on fonts only; that's environmental, not a code defect.
- **Tier 3:** needs Postgres + `prisma generate` + `prisma migrate` + Next 16. Bring
  up `docker-compose` for the DB, `npm run db:migrate && npm run db:seed`, then
  `npm run build`. Keep Stripe in **test mode** until the operator approves live.

**Placeholder scan (all tiers) — must come back empty of real-but-wrong data and
must surface every unfilled marker:**
```
grep -rinE "REPLACE|\{\{[A-Z_]+\}\}|405-000-0000|\(405\) 000-0000|example\.com|YOUR-SITE|yourbusiness\.com" \
  --include=*.ts --include=*.tsx --include=*.js --include=*.jsx --include=*.json \
  --include=*.html --include=*.md . | grep -v node_modules
```
Every hit is either (a) a field you still need to fill, or (b) an intentional marker
that must not reach a prospect. Resolve all before submitting for approval.

---

## 7. Handoff checklist

- [ ] Correct tier chosen for the business's primary action (§2).
- [ ] Primary config filled with **verified** facts (§3.3).
- [ ] Placeholder assets replaced (§3.4).
- [ ] Env vars set in the host, not the repo (§4).
- [ ] Build/typecheck passes (§6).
- [ ] Placeholder scan empty (§6).
- [ ] No real data from any *other* client present (§4).
- [ ] Tier 3 only: still in Stripe test mode, secrets unset/rotated, `/admin` not
      public — pending operator sign-off (§5).
- [ ] Submitted to operator for approval before publish/outbound (§5).
