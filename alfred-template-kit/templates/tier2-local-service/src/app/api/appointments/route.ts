import { NextResponse } from "next/server";

type AppointmentPayload = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  message?: string;
};

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10;
}

export async function POST(request: Request) {
  let body: AppointmentPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const firstName = body.firstName?.trim();
  const lastName = body.lastName?.trim();
  const phone = body.phone?.trim();
  const service = body.service?.trim();

  if (!firstName || !lastName || !phone || !service) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 }
    );
  }

  if (!isValidPhone(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  const submission = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    firstName,
    lastName,
    phone,
    email: body.email?.trim() || null,
    service,
    preferredDate: body.preferredDate || null,
    message: body.message?.trim() || null,
  };

  // Log for development; wire to email/CRM (e.g. Resend, SendGrid, practice software) in production.
  console.info("[Appointment request]", JSON.stringify(submission, null, 2));

  return NextResponse.json(
    {
      ok: true,
      message:
        "Appointment request received. Our team will contact you to confirm.",
    },
    { status: 201 }
  );
}
