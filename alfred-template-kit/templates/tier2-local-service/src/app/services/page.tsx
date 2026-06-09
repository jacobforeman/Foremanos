import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction } from "@/components/CallToAction";
import { buildMetadata } from "@/lib/seo";
import { services, site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dental Services",
  description:
    "Routine cleanings, dental implants, dentures, and braces in Oklahoma City at {{BUSINESS_NAME}}. Comprehensive family dentistry.",
  path: "/services",
  keywords: [
    "dental services OKC",
    "family dental care Oklahoma City",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-sage/10 px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-semibold text-sage-dark">
            Our dental services
          </h1>
          <p className="mt-4 text-lg text-muted">
            {site.name} provides full-service dentistry for Oklahoma City adults
            and families — so you can keep one trusted team for every need.
          </p>
        </div>
      </section>

      <section className="border-b border-sand bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden rounded-2xl border border-sand shadow-md">
            <Image
              src={site.images.cosmeticCare}
              alt="Patient receiving comfortable dental care at {{BUSINESS_NAME}} in Oklahoma City"
              width={1000}
              height={750}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-sage-dark">
              Comfortable, comprehensive care
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Beyond cleanings, implants, dentures, and braces, our team offers
              advanced treatment with a gentle, patient-first approach — so you
              feel informed and at ease every step of the way.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-24 rounded-2xl border border-sand bg-white p-8 shadow-sm"
          >
            <h2 className="font-display text-2xl font-semibold text-sage-dark">
              {service.title}
            </h2>
            <p className="mt-2 text-muted">{service.summary}</p>
            <p className="mt-4 leading-relaxed text-ink">{service.details}</p>
          </article>
        ))}
      </section>

      <CallToAction
        heading="Not sure which service you need?"
        subtext="Call us — we'll help you find the right visit for your smile."
        variant="compact"
      />
    </>
  );
}
