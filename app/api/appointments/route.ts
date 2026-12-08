import { dispatchCrmWebhook } from "../../../lib/crm-webhook";
import { db } from "../../../lib/db";
import { ensureDatabaseTables } from "../../../lib/db/ensure-tables";
import { appointments } from "../../../lib/db/schema";
import { sendAppointmentEmails } from "../../../lib/email";
import { checkRateLimit } from "../../../lib/rate-limit";

const validDivisions = new Set([
  "01 SGS Advisory",
  "02 SGS Operations",
  "03 SGS Digital",
  "04 SGS Exchange",
  "05 SGS Venture Studio",
  "06 SGS Ventures",
  "07 SGS Global Network",
]);

const validTypes = new Set([
  "Discovery Advisory Consultation (30 min)",
  "Venture Studio Blueprint Review (45 min)",
  "Opportunity Exchange Buyer Briefing (30 min)",
  "Operations & Digital Scoping (45 min)",
]);

const validFormats = new Set([
  "Video call (Google Meet / Zoom)",
  "Phone / WhatsApp call",
  "In-person (Nairobi)",
]);

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if ((origin && (!host || new URL(origin).host !== host)) || !request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Please use the booking form on this site." }, { status: 403 });
  }
  const limit = checkRateLimit(request, "appointments", 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many booking requests in a short period. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  if (Number(request.headers.get("content-length") || 0) > 20000) {
    return Response.json({ error: "Please shorten your booking notes." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please review your booking details." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Please review your booking details." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  const field = (key: string) => (typeof input[key] === "string" ? input[key].trim() : "");

  if (field("company_fax_hp") || field("website")) {
    return Response.json({ booked: true, emailSent: false });
  }

  const id = field("id");
  const name = field("name");
  const email = field("email");
  const phone = field("phone").slice(0, 40);
  const organisation = field("organisation").slice(0, 130);
  const division = field("division");
  const consultationType = field("consultationType");
  const preferredDate = field("preferredDate");
  const preferredSlot = field("preferredSlot");
  const format = field("format");
  const notes = field("notes").slice(0, 1200);

  if (
    !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ||
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !validDivisions.has(division) ||
    !validTypes.has(consultationType) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) ||
    !preferredSlot ||
    preferredSlot.length > 40 ||
    !validFormats.has(format) ||
    input.consent !== true
  ) {
    return Response.json(
      { error: "Please complete your name, email, consultation preferences, date, time slot and privacy consent." },
      { status: 422 },
    );
  }

  try {
    await ensureDatabaseTables();
    await db
      .insert(appointments)
      .values({
        id,
        name,
        email,
        phone,
        organisation,
        division,
        consultationType,
        preferredDate,
        preferredSlot,
        format,
        notes,
        status: "pending",
      })
      .onConflictDoNothing();

    const [emailResult] = await Promise.all([
      sendAppointmentEmails({
        id,
        name,
        email,
        phone,
        organisation,
        division,
        consultationType,
        preferredDate,
        preferredSlot,
        format,
        notes,
      }),
      dispatchCrmWebhook("appointment.booked", {
        id,
        name,
        email,
        phone,
        organisation,
        division,
        consultationType,
        preferredDate,
        preferredSlot,
        format,
        notes,
      }),
    ]);

    return Response.json(
      {
        booked: true,
        emailSent: emailResult.clientSent,
        adminNotified: emailResult.adminSent,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Appointment insert failed", error);
    return Response.json(
      { error: "Your consultation request could not be saved. Please try again in a moment." },
      { status: 503 },
    );
  }
}
