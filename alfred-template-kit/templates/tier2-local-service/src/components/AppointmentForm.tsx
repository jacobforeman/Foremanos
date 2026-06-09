"use client";

import { useState } from "react";
import { site, telLink } from "@/lib/site";

const serviceOptions = [
  "Routine Cleaning",
  "Dental Implants",
  "Dentures",
  "Braces",
  "Other / Not Sure",
];

type FormState = "idle" | "submitting" | "success" | "error";

export function AppointmentForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          (body as { error?: string }).error ?? "Unable to submit request."
        );
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please call us."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-sage/30 bg-sage/5 p-8 text-center"
        role="status"
      >
        <p className="font-display text-xl font-semibold text-sage-dark">
          Thank you — we received your request!
        </p>
        <p className="mt-3 text-muted">
          Our team will contact you shortly to confirm your appointment. For
          urgent needs, please call{" "}
          <a href={telLink()} className="font-semibold text-terracotta">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-sage-dark underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-sand bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-ink">
            First name *
          </label>
          <input
            id="firstName"
            name="firstName"
            required
            autoComplete="given-name"
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-ink">
            Last name *
          </label>
          <input
            id="lastName"
            name="lastName"
            required
            autoComplete="family-name"
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(405) 555-0123"
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-ink">
            Service needed *
          </label>
          <select
            id="service"
            name="service"
            required
            className="mt-1 w-full rounded-lg border border-sand bg-white px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-ink">
            Preferred date
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink">
          Notes (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your visit, insurance, or any questions."
          className="mt-1 w-full rounded-lg border border-sand px-3 py-2.5 text-ink outline-none focus:border-sage focus:ring-2 focus:ring-sage/20"
        />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {errorMessage}{" "}
          <a href={telLink()} className="font-semibold underline">
            Call {site.phoneDisplay}
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-terracotta px-6 py-3.5 text-base font-semibold text-white transition hover:bg-terracotta-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Request Appointment"}
      </button>

      <p className="text-xs text-muted">
        By submitting, you agree to be contacted by {site.name} regarding your
        appointment. This form does not replace emergency care — call 911 for
        medical emergencies.
      </p>
    </form>
  );
}
