import Link from "next/link";
import { Logo } from "@/components/Logo";
import { formatAddress, getAddressLines, site, telLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const addressLines = getAddressLines();

  return (
    <footer className="border-t border-sand bg-sand/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid divide-y divide-sand lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Location & CTAs */}
          <div className="flex flex-col items-center px-4 py-10 text-center lg:px-8">
            <Logo variant="footer" linked={false} />
            <p className="mt-4 font-display text-lg font-semibold text-sage-dark">
              {site.name}
            </p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-muted">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-6 flex w-full max-w-xs flex-col gap-2">
              <Link
                href="/book"
                className="rounded-md bg-sage-dark px-4 py-2.5 text-center font-display text-sm font-semibold text-cream transition hover:bg-sage"
              >
                Book Appointment
              </Link>
              <Link
                href="/contact"
                className="rounded-md bg-sage-dark px-4 py-2.5 text-center font-display text-sm font-semibold text-cream transition hover:bg-sage"
              >
                Contact Us
              </Link>
              <a
                href={telLink()}
                className="rounded-md bg-terracotta px-4 py-2.5 text-center font-display text-sm font-semibold text-white transition hover:bg-terracotta-dark"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
            <a
              href={site.maps.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Open in Google Maps →
            </a>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center px-4 py-10 text-center lg:px-8">
            <h2 className="font-display text-xl font-semibold text-sage-dark">
              Hours
            </h2>
            <ul className="mt-6 w-full max-w-xs space-y-2 text-sm text-ink">
              {site.hours.map(({ day, time }) => (
                <li
                  key={day}
                  className="flex justify-between gap-4 border-b border-sand/80 pb-2 last:border-0"
                >
                  <span className="font-semibold">{day}</span>
                  <span className={time === "Closed" ? "text-muted" : ""}>
                    {time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div className="flex flex-col px-4 py-10 lg:px-6">
            <h2 className="sr-only">Map</h2>
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-lg border border-sand bg-white shadow-sm lg:min-h-[320px]">
              <iframe
                title={`Map showing ${site.name} location`}
                src={site.maps.embedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={site.maps.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-1 rounded-md border border-sand bg-white px-3 py-2 text-sm font-medium text-ink shadow-sm transition hover:bg-cream"
            >
              Open in Maps
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-sand bg-cream px-4 py-4 text-center text-xs text-muted sm:px-6">
        © {year} {site.name}. {site.ownerNote}. · {formatAddress()}
      </div>
    </footer>
  );
}
