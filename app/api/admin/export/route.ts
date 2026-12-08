import { desc } from "drizzle-orm";
import { getAdminState } from "../../../../lib/admin-session";
import { db } from "../../../../lib/db";
import { ensureDatabaseTables } from "../../../../lib/db/ensure-tables";
import { appointments, enquiries, marketplaceRequests } from "../../../../lib/db/schema";

function csvCell(value: unknown): string {
  const raw = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

function toCsv(headers: string[], rows: unknown[][]): string {
  return [headers.map(csvCell).join(","), ...rows.map((r) => r.map(csvCell).join(","))].join("\r\n");
}

export async function GET(request: Request) {
  const state = await getAdminState();
  if (state.status !== "admin") {
    return Response.json({ error: "Unauthorised" }, { status: state.status === "signed-out" ? 401 : 403 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "enquiries";

  await ensureDatabaseTables();

  if (type === "appointments") {
    const rows = await db.select().from(appointments).orderBy(desc(appointments.createdAt)).limit(1000);
    const csv = toCsv(
      ["ID", "Created", "Status", "Name", "Email", "Phone", "Organisation", "Division", "Type", "Date", "Slot", "Format", "Notes"],
      rows.map((r) => [
        r.id,
        r.createdAt.toISOString(),
        r.status,
        r.name,
        r.email,
        r.phone,
        r.organisation,
        r.division,
        r.consultationType,
        r.preferredDate,
        r.preferredSlot,
        r.format,
        r.notes,
      ]),
    );
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="sgs-appointments.csv"',
      },
    });
  }

  if (type === "marketplace") {
    const rows = await db
      .select()
      .from(marketplaceRequests)
      .orderBy(desc(marketplaceRequests.createdAt))
      .limit(1000);
    const csv = toCsv(
      ["ID", "Created", "Status", "Listing", "Request Type", "Name", "Email", "Organisation", "NDA Accepted", "Notes"],
      rows.map((r) => [
        r.id,
        r.createdAt.toISOString(),
        r.status,
        r.listingTitle,
        r.requestType,
        r.name,
        r.email,
        r.organisation,
        r.ndaAccepted ? "Yes" : "No",
        r.notes,
      ]),
    );
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="sgs-marketplace-requests.csv"',
      },
    });
  }

  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.receivedAt)).limit(1000);
  const csv = toCsv(
    ["ID", "Received", "Status", "Name", "Email", "Organisation", "Focus", "Message", "CRM Notes"],
    rows.map((r) => [
      r.id,
      r.receivedAt.toISOString(),
      r.status,
      r.name,
      r.email,
      r.organisation,
      r.focus,
      r.message,
      r.notes,
    ]),
  );
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="sgs-enquiries-crm.csv"',
    },
  });
}
