import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { ContentImage } from "@/components/ContentImage";
import { buildMetadata } from "@/lib/seo";
import { differentiators, site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about {{BUSINESS_NAME}} — a women-owned Oklahoma City dentist led by {{PROVIDER}}. Friendly, comprehensive family dentistry.",
  path: "/about",
  keywords: ["about {{BUSINESS_NAME}}", "women owned dentist OKC"],
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-sand/60 to-cream px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="font-display text-4xl font-semibold text-sage-dark">
              About {site.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We are a local Oklahoma City dental practice built on warmth,
              expertise, and respect for every patient who walks through our door.
            </p>
          </div>
          <ContentImage
            src={site.images.teamLeadership}
            alt="{{BUSINESS_NAME}} team members welcoming patients in Oklahoma City"
            caption="A friendly team that treats you like family"
            aspect="video"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 leading-relaxed text-muted sm:px-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-sage-dark">
            Women-owned, community-focused
          </h2>
          <p className="mt-3">
            {site.shortName} is proudly {site.ownerNote.toLowerCase()}. That means
            attentive leadership, a culture of listening, and a team that reflects
            the families we serve across Oklahoma City and nearby communities.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-sage-dark">
            {site.doctor} — care patients rave about
          </h2>
          <p className="mt-3">
            {site.doctor} has earned a reputation for being spectacular — not just
            for clinical results, but for taking time to explain treatment, answer
            questions, and make visits comfortable. Whether you are due for a
            cleaning or exploring implants, dentures, or braces, you are in
            capable, caring hands.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-sage-dark">
            We do it all — under one roof
          </h2>
          <p className="mt-3">
            From preventive care to restorative and orthodontic treatment, our
            goal is to be the dental home your whole family can rely on. No need
            to bounce between offices for routine and specialty needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {differentiators.map((d) => (
            <div
              key={d.title}
              className="rounded-xl border border-sand bg-white p-5 shadow-sm"
            >
              <h3 className="font-semibold text-ink">{d.title}</h3>
              <p className="mt-2 text-sm">{d.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sage/10 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-semibold text-sage-dark sm:text-3xl">
            Visit us in Oklahoma City
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            From the moment you arrive, you&apos;ll be greeted by a team that
            genuinely enjoys working together — and caring for the community we
            call home.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block text-sm font-semibold text-terracotta hover:text-terracotta-dark"
          >
            Directions &amp; contact →
          </Link>
        </div>
      </section>

      <CallToAction
        heading="Become part of the {{BUSINESS_NAME}} family"
        subtext="New patients welcome. Call or book online — we look forward to meeting you."
      />
    </>
  );
}
