import { revalidatePath } from "next/cache";
import { getAdminState } from "../../../../../lib/admin-session";
import { db } from "../../../../../lib/db";
import { ensureDatabaseTables } from "../../../../../lib/db/ensure-tables";
import { marketplaceListings } from "../../../../../lib/db/schema";

const validCategories = new Set(["Technology", "Services", "Agriculture", "Hospitality", "Energy"]);
const validStages = new Set([
  "Concept-stage",
  "Feasibility-assessed",
  "Prototype-ready",
  "Launch-ready",
  "Operational",
]);

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function POST(request: Request) {
  const state = await getAdminState();
  if (state.status !== "admin") {
    return Response.json({ error: "Unauthorised" }, { status: state.status === "signed-out" ? 401 : 403 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const str = (k: string, max = 300) => (typeof body[k] === "string" ? body[k].trim().slice(0, max) : "");
  const title = str("title", 140);
  const id = str("id", 80) || slugify(title);
  const category = str("category", 40);
  const region = str("region", 80);
  const model = str("model", 100);
  const startupCapital = str("startupCapital", 60);
  const blueprintPrice = str("blueprintPrice", 60);
  const stage = str("stage", 40);
  const summary = str("summary", 800);
  const opportunity = str("opportunity", 800);
  const idealOperator = str("idealOperator", 500);
  const isPrototype = body.isPrototype !== false;
  const published = body.published !== false;
  const sortOrder = typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder) ? Math.round(body.sortOrder) : 100;
  const deliverablesRaw = Array.isArray(body.deliverables)
    ? body.deliverables.filter((item): item is string => typeof item === "string" && item.trim().length > 0).map((s) => s.trim().slice(0, 180))
    : typeof body.deliverables === "string"
      ? body.deliverables
          .split("\n")
          .map((s) => s.trim().slice(0, 180))
          .filter(Boolean)
      : [];

  if (
    !id ||
    !title ||
    !validCategories.has(category) ||
    !validStages.has(stage) ||
    !region ||
    !model ||
    !startupCapital ||
    !blueprintPrice ||
    !summary
  ) {
    return Response.json({ error: "Please complete all required listing fields." }, { status: 422 });
  }

  await ensureDatabaseTables();
  await db
    .insert(marketplaceListings)
    .values({
      id,
      title,
      category,
      region,
      model,
      startupCapital,
      blueprintPrice,
      stage,
      summary,
      opportunity: opportunity || summary,
      idealOperator: idealOperator || "Qualified entrepreneurs and investors.",
      deliverables: deliverablesRaw.length
        ? deliverablesRaw
        : [
            "Executive documentation & investor pitch deck",
            "Market intelligence & demand validation",
            "Financial architecture & break-even projections",
            "Operational, regulatory & execution roadmap",
          ],
      isPrototype,
      published,
      sortOrder,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: marketplaceListings.id,
      set: {
        title,
        category,
        region,
        model,
        startupCapital,
        blueprintPrice,
        stage,
        summary,
        opportunity: opportunity || summary,
        idealOperator: idealOperator || "Qualified entrepreneurs and investors.",
        deliverables: deliverablesRaw.length ? deliverablesRaw : undefined,
        isPrototype,
        published,
        sortOrder,
        updatedAt: new Date(),
      },
    });

  revalidatePath("/exchange");
  return Response.json({ ok: true, id });
}
