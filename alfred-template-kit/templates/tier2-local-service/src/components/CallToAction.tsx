import Link from "next/link";
import { site, telLink } from "@/lib/site";

type CTAProps = {
  heading?: string;
  subtext?: string;
  variant?: "default" | "compact";
};

export function CallToAction({
  heading = "Ready for a healthier smile?",
  subtext = "Call our Oklahoma City office or request an appointment online.",
  variant = "default",
}: CTAProps) {
  const padding = variant === "compact" ? "py-10" : "py-14";

  return (
    <section
      className={`${padding} bg-sage text-cream`}
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="cta-heading" className="font-display text-2xl font-semibold sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-3 text-cream/85">{subtext}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={telLink()}
            className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-terracotta px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-terracotta-dark"
          >
            Call Now — {site.phoneDisplay}
          </a>
          <Link
            href="/book"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full border-2 border-cream/40 px-8 py-3.5 text-base font-semibold text-cream transition hover:border-cream hover:bg-cream/10"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
