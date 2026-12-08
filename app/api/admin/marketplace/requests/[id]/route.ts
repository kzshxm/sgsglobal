import { eq } from "drizzle-orm";
import { getAdminState } from "../../../../../../lib/admin-session";
import { db } from "../../../../../../lib/db";
import { ensureDatabaseTables } from "../../../../../../lib/db/ensure-tables";
import {
  marketplaceRequests,
  marketplaceRequestStatuses,
  type MarketplaceRequestStatus,
} from "../../../../../../lib/db/schema";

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
    return Response.json({ error: "Invalid request ID" }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (
    typeof body.status !== "string" ||
    !marketplaceRequestStatuses.includes(body.status as MarketplaceRequestStatus)
  ) {
    return Response.json({ error: "Invalid request status" }, { status: 422 });
  }
  await ensureDatabaseTables();
  await db
    .update(marketplaceRequests)
    .set({ status: body.status })
    .where(eq(marketplaceRequests.id, id));
  return Response.json({ ok: true });
}
