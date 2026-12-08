import { dispatchCrmWebhook } from "../../../../lib/crm-webhook";
import { db } from "../../../../lib/db";
import { ensureDatabaseTables } from "../../../../lib/db/ensure-tables";
import { marketplaceRequests } from "../../../../lib/db/schema";
import { sendMarketplaceRequestEmails } from "../../../../lib/email";
import { checkRateLimit } from "../../../../lib/rate-limit";

const validRequestTypes = new Set([
  "nda_access",
  "blueprint_purchase",
  "territorial_license",
  "turnkey_launch",
]);

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if ((origin && (!host || new URL(origin).host !== host)) || !request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Please submit requests from this site." }, { status: 403 });
  }
  const limit = checkRateLimit(request, "marketplace-requests", 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many access requests in a short period. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  if (Number(request.headers.get("content-length") || 0) > 20000) {
    return Response.json({ error: "Please shorten your request." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please review your request details." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Please review your request details." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  const field = (key: string) => (typeof input[key] === "string" ? input[key].trim() : "");

  if (field("website")) return Response.json({ received: true });

  const id = field("id");
  const listingId = field("listingId").slice(0, 100);
  const listingTitle = field("listingTitle").slice(0, 160);
  const requestType = field("requestType");
  const name = field("name");
  const email = field("email");
  const organisation = field("organisation").slice(0, 130);
  const notes = field("notes").slice(0, 1200);
  const ndaAccepted = input.ndaAccepted === true;

  if (
    !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ||
    !listingId ||
    !listingTitle ||
    !validRequestTypes.has(requestType) ||
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !ndaAccepted ||
    input.consent !== true
  ) {
    return Response.json(
      { error: "Please complete your name, valid email, request type, NDA acknowledgement and privacy consent." },
      { status: 422 },
    );
  }

  try {
    await ensureDatabaseTables();
    await db
      .insert(marketplaceRequests)
      .values({
        id,
        listingId,
        listingTitle,
        requestType,
        name,
        email,
        organisation,
        ndaAccepted,
        notes,
        status: "pending_review",
      })
      .onConflictDoNothing();

    const [emailResult] = await Promise.all([
      sendMarketplaceRequestEmails({
        listingTitle,
        requestType,
        name,
        email,
        organisation,
        notes,
      }),
      dispatchCrmWebhook("marketplace.request_created", {
        id,
        listingId,
        listingTitle,
        requestType,
        name,
        email,
        organisation,
        ndaAccepted,
        notes,
      }),
    ]);

    return Response.json({ received: true, emailSent: emailResult.clientSent }, { status: 201 });
  } catch (error) {
    console.error("Marketplace request insert failed", error);
    return Response.json(
      { error: "Your marketplace access request could not be saved. Please try again shortly." },
      { status: 503 },
    );
  }
}
