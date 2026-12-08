import { eq } from "drizzle-orm";
import { getAdminState } from "../../../../../lib/admin-session";
import { db } from "../../../../../lib/db";
import { ensureDatabaseTables } from "../../../../../lib/db/ensure-tables";
import { enquiries, enquiryStatuses, type EnquiryStatus } from "../../../../../lib/db/schema";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const state = await getAdminState();
  if (state.status !== "admin") {
    return Response.json({ error: "Unauthorised" }, { status: state.status === "signed-out" ? 401 : 403 });
  }
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/i.test(id)) {
    return Response.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const updates: { status?: EnquiryStatus; notes?: string; updatedAt: Date } = {
    updatedAt: new Date(),
  };

  if (typeof body.status === "string") {
    if (!enquiryStatuses.includes(body.status as EnquiryStatus)) {
      return Response.json({ error: "Invalid CRM status" }, { status: 422 });
    }
    updates.status = body.status as EnquiryStatus;
  }

  if (typeof body.notes === "string") {
    updates.notes = body.notes.trim().slice(0, 4000);
  }

  await ensureDatabaseTables();
  await db.update(enquiries).set(updates).where(eq(enquiries.id, id));
  return Response.json({ ok: true });
}
