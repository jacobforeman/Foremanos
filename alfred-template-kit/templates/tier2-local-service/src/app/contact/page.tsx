import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { getAddressLines, site, telLink } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact {{BUSINESS_NAME}} at {{ADDRESS}}, Oklahoma City. Call {{PHONE}} or book an appointment online.",
  path: "/contact",
  keywords: ["contact dentist Oklahoma City", "{{BUSINESS_NAME}} phone"],
});

export default function ContactPage() {
  const addressLines = getAddressLines();

  return (
    <>
      <section className="bg-sand/40 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-sand shadow-md">
          <Image
            src={site.images.teamEntrance}
            alt="{{BUSINESS_NAME}} office entrance — Oklahoma City"
            width={1200}
            height={800}
            className="h-auto max-h-72 w-full object-cover object-center sm:max-h-80"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="font-display text-4xl font-semibold text-sage-dark">
          Contact us
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          We serve Oklahoma City and surrounding communities. Reach out by phone for
          the fastest response — our primary way to help new and returning patients.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-sage-dark">
              Call now
            </h2>
            <p className="mt-2 text-sm text-muted">Mon–Fri 7:40 AM – 5:00 PM</p>
            <a
              href={telLink()}
              className="mt-4 inline-block text-2xl font-semibold text-terracotta hover:text-terracotta-dark"
            >
              {site.phoneDisplay}
            </a>
          </div>

          <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-sage-dark">
              Location
            </h2>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-muted">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={site.maps.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Get directions →
            </a>
          </div>

          <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm sm:col-span-2">
            <h2 className="font-display text-xl font-semibold text-sage-dark">
              Email
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block font-medium text-terracotta hover:text-terracotta-dark"
            >
              {site.email}
            </a>
            <p className="mt-4">
              <Link
                href="/book"
                className="inline-flex rounded-full bg-sage px-6 py-2.5 text-sm font-semibold text-cream hover:bg-sage-dark"
              >
                Book appointment online
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-sand shadow-sm">
          <iframe
            title={`Map showing ${site.name}`}
            src={site.maps.embedUrl}
            className="h-64 w-full border-0 sm:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="mt-10 rounded-2xl bg-sand/50 p-6">
          <h2 className="font-semibold text-ink">Office hours</h2>
          <ul className="mt-3 space-y-2 text-muted">
            {site.hours.map((h) => (
              <li
                key={h.day}
                className="flex justify-between gap-4 text-sm sm:text-base"
              >
                <span className="font-medium text-ink">{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
