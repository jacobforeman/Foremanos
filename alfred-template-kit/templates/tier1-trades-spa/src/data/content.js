/* =====================================================================
 * TIER 1 — TRADES / LOCAL-SERVICE SPA  ·  SINGLE-FILE FILL SURFACE
 * ---------------------------------------------------------------------
 * ALFRED: every per-client value for this template lives in THIS file.
 * Fill `business`, `PHONE`/`PHONE_HREF`, `services`, `pricing`, `gallery`.
 * Do NOT hardcode brand, phone, or city anywhere in App.jsx — it all
 * reads from here. See TEMPLATE.md for the field-by-field manifest.
 * Defaults below are a runnable SAMPLE (Acme Lawn & Landscape) so the
 * site previews out of the box. Replace every // REPLACE line.
 * ===================================================================== */

export const business = {
  name: 'Acme Lawn & Landscape',          // REPLACE — full legal/brand name (footer, title)
  logoTitle: 'Acme',                        // REPLACE — large logo word
  logoSub: 'Lawn & Landscape',              // REPLACE — small line under the logo word
  badge: 'Free Estimates',                  // REPLACE/keep — hero pill
  heroLead:
    'Full-service lawn and landscape care for the Oklahoma City metro and nearby areas — mowing, gardens, cleanup, and more, done right.', // REPLACE
  heroImageAlt: 'Freshly maintained lawn',  // REPLACE — hero background alt text
  serviceArea: 'the Oklahoma City metro area', // REPLACE — used in contact + meta
}

/* PLACEHOLDER PHONE — zeros on purpose so nothing dials a real line during
 * generation/preview. REPLACE both with the client's real number before launch. */
export const PHONE = '405-000-0000'         // REPLACE
export const PHONE_HREF = 'tel:+14050000000' // REPLACE

export const services = [
  { name: 'Gardens', icon: '🌻' },
  { name: 'Lawn Care', icon: '🌿' },
  { name: 'Tree Removal', icon: '🌳' },
  { name: 'Water Proofing', icon: '💧' },
]

/** Placeholder pricing — swap in real numbers when ready. */
export const pricing = [
  {
    name: 'Basic Mow',
    price: '$45',
    unit: 'per visit',
    description: 'Mow and tidy up a standard residential yard.',
    featured: false,
  },
  {
    name: 'Full Service',
    price: '$65',
    unit: 'per visit',
    description: 'Mow, edge, trim, and blow off walkways and driveways.',
    featured: true,
  },
  {
    name: 'Garden Beds',
    price: '$85',
    unit: 'starting at',
    description: 'Weeding, mulch touch-up, and seasonal bed cleanup.',
    featured: false,
  },
  {
    name: 'Tree Removal',
    price: 'Free estimate',
    unit: '',
    description: 'Safe removal and cleanup — price depends on size and access.',
    featured: false,
  },
  {
    name: 'Water Proofing',
    price: 'Free estimate',
    unit: '',
    description: 'Protect foundations and problem areas — call for a quote.',
    featured: false,
  },
]

/** Placeholder gallery — replace `src` with files in public/gallery/ when ready. */
export const gallery = [
  { src: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80', alt: 'Freshly mowed green lawn' },
  { src: 'https://images.unsplash.com/photo-1598902108859-10c355b386e8?w=800&q=80', alt: 'Landscaped garden beds with flowers' },
  { src: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80', alt: 'Lawn care equipment on a healthy yard' },
  { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80', alt: 'Well-maintained backyard garden' },
  { src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80', alt: 'Trimmed hedges along a walkway' },
  { src: 'https://images.unsplash.com/photo-1592150621744-aca64f48394e?w=800&q=80', alt: 'Tree-lined residential property' },
]
