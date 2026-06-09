import { getSiteUrl } from "./url";

// =====================================================================
// TIER 2 — MULTI-PAGE LOCAL-SERVICE SITE  ·  PRIMARY FILL SURFACE
// ---------------------------------------------------------------------
// ALFRED: this `site` object is the per-client identity. Replace EVERY
// field below with the real business's verified facts. NEVER ship the
// sample address, phone, doctor, geo, or maps URL onto another business.
// Sample vertical is dental — to re-vertical, also edit `services`,
// `differentiators`, the JSON-LD @type in components/JsonLd.tsx, and the
// copy in src/app/*/page.tsx. See TEMPLATE.md for the full manifest.
// =====================================================================
export const site = {
  name: "Sample Family Practice",            // REPLACE — full business name
  shortName: "Sample Practice",              // REPLACE — short brand
  tagline: "REPLACE — one-line value prop, e.g. Friendly family dentistry in {City}",
  description:
    "REPLACE — 1–2 sentence meta description with business type, city, key services, and a call-to-action.",
  url: getSiteUrl(),
  phone: "4050000000",                        // REPLACE — digits only; zeros = placeholder
  phoneDisplay: "(405) 000-0000",             // REPLACE
  email: "info@example.com",                  // REPLACE
  address: {
    line1: "REPLACE — Street address",
    line2: "",                                // REPLACE/clear — suite, floor, etc.
    city: "Oklahoma City",                    // REPLACE
    state: "OK",                              // REPLACE
    stateFull: "Oklahoma",                    // REPLACE
    zip: "00000",                             // REPLACE
    country: "US",
  },
  maps: {
    // REPLACE both — get from the client's real Google Business Profile.
    googleUrl: "https://maps.google.com/?q=REPLACE",
    embedUrl:
      "https://www.google.com/maps?q=REPLACE+ADDRESS&hl=en&z=15&output=embed",
  },
  geo: {
    latitude: 35.4676,                        // REPLACE — real lat (used in LocalBusiness JSON-LD)
    longitude: -97.5164,                      // REPLACE — real lng
  },
  hours: [
    { day: "Monday", time: "8:00 AM – 5:00 PM" },     // REPLACE all hours
    { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
    { day: "Thursday", time: "8:00 AM – 5:00 PM" },
    { day: "Friday", time: "8:00 AM – 5:00 PM" },
    { day: "Saturday", time: "Closed" },
    { day: "Sunday", time: "Closed" },
  ],
  doctor: "REPLACE — lead provider / owner name (or remove if N/A)",
  ownerNote: "REPLACE/clear — e.g. Women-owned practice",
  images: {
    logo: "/images/logo.png",
    ogShare: "/opengraph-image",
    heroTeam: "/images/hero-team.png",
    teamEntrance: "/images/team-entrance.png",
    teamCasual: "/images/team-casual.png",
    teamLeadership: "/images/team-leadership.png",
    cosmeticCare: "/images/cosmetic-care.png",
  },
} as const;

export const services = [
  {
    slug: "routine-cleaning",
    title: "Routine Cleaning",
    summary:
      "Preventive cleanings and exams to keep your smile healthy for the whole family.",
    details:
      "Regular checkups help catch issues early, freshen your breath, and protect your gums. We make visits comfortable for adults and kids alike.",
  },
  {
    slug: "implants",
    title: "Dental Implants",
    summary:
      "Durable, natural-looking tooth replacement so you can eat, speak, and smile with confidence.",
    details:
      "From single-tooth solutions to full-arch restoration, our team walks you through every step with clear guidance and compassionate care.",
  },
  {
    slug: "dentures",
    title: "Dentures",
    summary:
      "Custom-fit full and partial dentures designed for comfort and a natural appearance.",
    details:
      "Whether you need new dentures or adjustments to an existing set, we focus on fit, function, and how you feel when you leave our office.",
  },
  {
    slug: "braces",
    title: "Braces",
    summary:
      "Straighten teeth and correct bite issues with personalized orthodontic treatment.",
    details:
      "We help patients of all ages understand their options and build a treatment plan that fits your goals, timeline, and lifestyle.",
  },
] as const;

export const differentiators = [
  {
    title: "REPLACE — Differentiator 1",
    description:
      "REPLACE — e.g. ownership/credential angle (women-owned, family-owned, board-certified).",
  },
  {
    title: "REPLACE — Led by {Provider}",
    description:
      "REPLACE — trust line about the lead provider/owner and their reputation in {City}.",
  },
  {
    title: "Helpful & Friendly",
    description:
      "REPLACE/keep — from first call to follow-up, the team makes it feel approachable, not stressful.",
  },
  {
    title: "Comprehensive Care",
    description:
      "REPLACE — the breadth of services so clients can stay with one trusted local office.",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book Appointment" },
  { href: "/contact", label: "Contact" },
] as const;

export function telLink(phone = site.phone) {
  return `tel:+1${phone}`;
}

export function getAddressLines(): string[] {
  const { line1, line2, city, state, zip } = site.address;
  return [line1, line2, `${city}, ${state} ${zip}`].filter(Boolean);
}

export function formatAddress() {
  const { line1, city, state, zip } = site.address;
  return `${line1}, ${city}, ${state} ${zip}`;
}
