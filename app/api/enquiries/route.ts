import { dispatchCrmWebhook } from "../../../lib/crm-webhook";
import { db } from "../../../lib/db";
import { ensureDatabaseTables } from "../../../lib/db/ensure-tables";
import { enquiries } from "../../../lib/db/schema";
import { sendEnquiryEmails } from "../../../lib/email";
import { checkRateLimit } from "../../../lib/rate-limit";
import { focusOptions } from "../../../lib/services";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if ((origin && (!host || new URL(origin).host !== host)) || !request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Please use the enquiry form on this site." }, { status: 403 });
  }
  const limit = checkRateLimit(request, "enquiries", 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many submissions in a short period. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  if (Number(request.headers.get("content-length") || 0) > 20000) {
    return Response.json({ error: "Please shorten the enquiry." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please review your enquiry." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Please review your enquiry." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  const field = (key: string) => {
    const value = input[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const id = field("id"),
    name = field("name"),
    email = field("email"),
    organisation = field("organisation"),
    message = field("message"),
    focus = field("focus");
  if (field("website")) return Response.json({ received: true });
  if (
    !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ||
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    organisation.length > 130 ||
    !focusOptions.includes(focus) ||
    message.length < 10 ||
    message.length > 1800 ||
    input.consent !== true
  ) {
    return Response.json(
      { error: "Please provide your name, a valid email and at least 10 characters about your business." },
      { status: 422 },
    );
  }
  try {
    await ensureDatabaseTables();
    await db
      .insert(enquiries)
      .values({ id, name, email, organisation, focus, message, status: "new", notes: "" })
      .onConflictDoNothing();
    const [emailResult] = await Promise.all([
      sendEnquiryEmails({ name, email, organisation, focus, message }),
      dispatchCrmWebhook("enquiry.created", { id, name, email, organisation, focus, message }),
    ]);
    return Response.json({ received: true, emailSent: emailResult.clientSent }, { status: 201 });
  } catch (error) {
    console.error("Enquiry insert failed", error);
    return Response.json(
      { error: "Your enquiry could not be saved. Please try again in a moment." },
      { status: 503 },
    );
  }
}
