import { eq } from "drizzle-orm";
import { getAdminState } from "../../../../../lib/admin-session";
import { db } from "../../../../../lib/db";
import { ensureDatabaseTables } from "../../../../../lib/db/ensure-tables";
import {
  appointments,
  appointmentStatuses,
  type AppointmentStatus,
} from "../../../../../lib/db/schema";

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
    return Response.json({ error: "Invalid appointment ID" }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof body.status !== "string" || !appointmentStatuses.includes(body.status as AppointmentStatus)) {
    return Response.json({ error: "Invalid appointment status" }, { status: 422 });
  }
  await ensureDatabaseTables();
  await db.update(appointments).set({ status: body.status }).where(eq(appointments.id, id));
  return Response.json({ ok: true });
}
