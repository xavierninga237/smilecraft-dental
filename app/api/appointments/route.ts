import { NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/schema";

/**
 * POST /api/appointments
 * Validates a booking request server-side. This is the integration point —
 * replace the "TODO" block with your CRM call, database insert, or email
 * (e.g. Resend, Twilio, a Google Sheet, or your practice-management API).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // TODO: persist / notify here. For the concept we just log it.
  console.log("[appointment request]", {
    name: data.name,
    phone: data.phone,
    email: data.email,
    date: data.date,
    time: data.time,
    service: data.service,
  });

  // Simulate a tiny bit of work so the UI's pending state is visible.
  await new Promise((r) => setTimeout(r, 400));

  return NextResponse.json({ ok: true, message: "Appointment request received." }, { status: 200 });
}

export function GET() {
  return NextResponse.json({ ok: true, endpoint: "appointments", method: "POST" });
}
