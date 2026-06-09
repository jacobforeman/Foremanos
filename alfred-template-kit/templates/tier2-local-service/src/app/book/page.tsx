import type { Metadata } from "next";
import { AppointmentForm } from "@/components/AppointmentForm";
import { buildMetadata } from "@/lib/seo";
import { site, telLink } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Book Appointment",
  description:
    "Request a dental appointment at {{BUSINESS_NAME}} in Oklahoma City. Cleanings, implants, dentures, braces, and more.",
  path: "/book",
  keywords: ["book dentist Oklahoma City", "dental appointment OKC"],
});

export default function BookPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-sage-dark">
        Book an appointment
      </h1>
      <p className="mt-4 text-muted">
        Fill out the form below and our team will reach out to confirm your visit.
        Prefer to talk now?{" "}
        <a href={telLink()} className="font-semibold text-terracotta hover:text-terracotta-dark">
          Call {site.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-10">
        <AppointmentForm />
      </div>
    </section>
  );
}
