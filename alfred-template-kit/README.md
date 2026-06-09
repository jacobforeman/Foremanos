# Alfred Template Kit

Three production-grade website templates and the rules for choosing and filling them.
Built for Alfred to generate client sites contextually, under operator governance.

```
alfred-template-kit/
├── ALFRED_GENERATION_SPEC.md      ← READ FIRST: tier selection, fill workflow,
│                                     NEVER rules, approval gates, verification
└── templates/
    ├── tier1-trades-spa/          Vite + React · brochure/call · static
    │   └── TEMPLATE.md            ← fill manifest
    ├── tier2-local-service/       Next 15 + TS · booking + local SEO · Node
    │   └── TEMPLATE.md
    └── tier3-ecommerce/           Next 16 + TS + Prisma + Stripe · storefront
        └── TEMPLATE.md
```

## How to use
1. Read **`ALFRED_GENERATION_SPEC.md`**.
2. Pick the tier by the business's primary action (spec §2).
3. Copy that tier dir to a fresh project — **never edit the kit originals**.
4. Read that tier's **`TEMPLATE.md`** and fill its config with verified facts.
5. Verify (build + placeholder scan, spec §6).
6. Submit to the operator for approval before publish or outbound (spec §5).

## Tier at a glance
| Need | Tier | Effort | Approval gate |
|------|------|--------|---------------|
| Call / get a quote | 1 | Low | Light |
| Book / be found / build trust | 2 | Medium | Medium |
| Sell products online | 3 | High | **Hard** (money, auth, DB, PII) |

## Status of these templates
Genericized from three real builds: all real client data scrubbed (names, phones,
addresses, geo, customer reviews) and replaced with `REPLACE` values and `{{TOKENS}}`.
They are clean baselines, not deliverables — every one needs a fill pass per client.

- Tier 1: refactored to a single-file config (`src/data/content.js`); **build-verified**.
- Tier 2: identity centralized in `src/lib/site.ts`; reviews scrubbed; **typecheck-verified**.
- Tier 3: brand/seed genericized; **not build-verified here** (needs Postgres + Next 16).
  Verify on a machine with a DB per its TEMPLATE.md before relying on it.
