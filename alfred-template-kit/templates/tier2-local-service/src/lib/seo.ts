import type { Metadata } from "next";
import {
  getFeaturedReviews,
  getReviewSummary,
  hasReviewsOnSite,
} from "./reviews";
import { site } from "./site";
import { getSiteUrl } from "./url";

type PageSEO = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

const defaultKeywords = [
  "dentist Oklahoma City",
  "family dentist OKC",
  "{{BUSINESS_NAME}}",
  "women owned dentist Oklahoma",
  "dental implants Oklahoma City",
  "dentures OKC",
  "braces Oklahoma City",
  "routine dental cleaning OKC",
  "{{PROVIDER}} dentist",
];

const siteUrl = getSiteUrl();
const defaultTitle = `${site.name} | Family Dentist in Oklahoma City, OK`;
/** Absolute URL — required for Facebook / iMessage link previews */
const shareImage = new URL(site.images.ogShare, siteUrl).toString();

function sharedOpenGraph(
  title: string,
  description: string,
  url: string
): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "en_US",
    url,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: shareImage,
        secureUrl: shareImage,
        width: 1200,
        height: 630,
        alt: `${site.name} logo — ${site.tagline}`,
        type: "image/png",
      },
    ],
  };
}

function sharedTwitter(title: string, description: string): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  };
}

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
}: PageSEO): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle =
    path === "/" || path === ""
      ? defaultTitle
      : `${title} | ${site.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [...defaultKeywords, ...keywords],
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    openGraph: sharedOpenGraph(fullTitle, description, url),
    twitter: sharedTwitter(fullTitle, description),
    robots: { index: true, follow: true },
    icons: {
      icon: [{ url: site.images.logo, type: "image/png" }],
      apple: [{ url: site.images.logo, type: "image/png" }],
    },
    other: {
      "geo.region": "US-OK",
      "geo.placename": site.address.city,
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: sharedOpenGraph(defaultTitle, site.description, siteUrl),
  twitter: sharedTwitter(defaultTitle, site.description),
  icons: {
    icon: [{ url: site.images.logo, type: "image/png" }],
    apple: [{ url: site.images.logo, type: "image/png" }],
  },
};

export function localBusinessJsonLd() {
  const reviewSummary = getReviewSummary();
  const aggregateRating =
    reviewSummary.totalReviewCount != null &&
    reviewSummary.totalReviewCount > 0
      ? {
          "@type": "AggregateRating",
          ratingValue: reviewSummary.averageRating,
          bestRating: 5,
          reviewCount: reviewSummary.totalReviewCount,
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.name,
    description: site.description,
    url: siteUrl,
    telephone: `+1-${site.phone.slice(0, 3)}-${site.phone.slice(3, 6)}-${site.phone.slice(6)}`,
    email: site.email,
    image: shareImage,
    logo: `${siteUrl}${site.images.logo}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: "Oklahoma City",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "07:40",
        closes: "17:00",
      },
    ],
    ...(aggregateRating ? { aggregateRating } : {}),
    sameAs: [],
    founder: {
      "@type": "Person",
      name: site.doctor,
    },
  };
}

export function reviewJsonLd() {
  if (!hasReviewsOnSite()) return null;

  const reviews = getReviewSummary();
  const featured = getFeaturedReviews(6);

  return featured.map((review) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Dentist",
      name: site.name,
    },
    author: { "@type": "Person", name: review.author },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
    },
    reviewBody: review.text,
    publisher: { "@type": "Organization", name: reviews.source },
  }));
}
