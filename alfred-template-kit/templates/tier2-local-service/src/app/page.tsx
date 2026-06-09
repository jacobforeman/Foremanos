import Image from "next/image";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServiceCard } from "@/components/ServiceCard";
import { services, site, telLink } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-sage/10 via-cream to-sand/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-16">
          <div className="order-2 lg:order-1">
            <p className="inline-flex rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sage-dark">
              {site.ownerNote} · {site.address.city}, {site.address.state}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-sage-dark sm:text-5xl">
              REPLACE — hero headline (value prop for {site.name})
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {site.name} offers comprehensive dentistry for adults and families
              across Oklahoma City. From routine cleanings to implants, dentures,
              and braces — {site.doctor} and our friendly team do it all with care
              you can trust.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={telLink()}
                className="inline-flex items-center justify-center rounded-full bg-terracotta px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-terracotta-dark"
              >
                Call Now — {site.phoneDisplay}
              </a>
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-full border-2 border-sage/30 bg-white px-8 py-3.5 text-base font-semibold text-sage-dark transition hover:border-sage"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-sand shadow-lg sm:rounded-3xl">
              <Image
                src={site.images.heroTeam}
                alt="{{BUSINESS_NAME}} team — women-owned family dentistry in Oklahoma City"
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <p className="mt-3 text-center text-sm text-muted lg:text-left">
              Meet the friendly team behind your OKC smile
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="services-heading">
        <div className="text-center">
          <h2
            id="services-heading"
            className="font-display text-3xl font-semibold text-sage-dark"
          >
            Dental services for every stage of life
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Whether you need a six-month cleaning or a full smile restoration, our
            OKC team is here to help.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} slug={s.slug} title={s.title} summary={s.summary} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/services"
            className="text-sm font-semibold text-terracotta hover:text-terracotta-dark"
          >
            View all services →
          </Link>
        </p>
      </section>

      <ReviewsSection />

      <section className="bg-sand/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold text-sage-dark">
                Care you can feel good about
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                {site.shortName} is known across the Oklahoma City community for
                being helpful, welcoming, and thorough. Patients appreciate{" "}
                <strong className="text-ink">{site.doctor}</strong> for exceptional
                clinical skill and a calm chair-side manner — especially if dental
                visits have felt stressful in the past.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                As a women-owned practice, we understand busy families and treat
                every patient like a neighbor, not a number.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-block text-sm font-semibold text-terracotta hover:text-terracotta-dark"
              >
                Meet our practice →
              </Link>
            </div>
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-sand shadow-md">
                <Image
                  src={site.images.teamCasual}
                  alt="{{BUSINESS_NAME}} staff — welcoming team in Oklahoma City"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <blockquote className="rounded-2xl border-l-4 border-terracotta bg-white px-6 py-5 shadow-sm">
                <p className="font-display text-lg italic leading-relaxed text-sage-dark">
                  &ldquo;Friendly from the first phone call to checkout. The whole
                  team explained everything clearly and made me feel at ease.&rdquo;
                </p>
                <footer className="mt-3 text-sm font-medium text-muted">
                  — Oklahoma City patient
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
