import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getAdminState } from "../../../../lib/admin-session";
import { defaultCmsDefinitions } from "../../../../lib/cms";
import { db } from "../../../../lib/db";
import { ensureDatabaseTables } from "../../../../lib/db/ensure-tables";
import { cmsBlocks } from "../../../../lib/db/schema";

const validKeys = new Map(defaultCmsDefinitions.map((d) => [d.key, d]));

function revalidateCmsRoutes() {
  revalidatePath("/");
  revalidatePath("/advisory");
  revalidatePath("/operations");
  revalidatePath("/digital");
  revalidatePath("/ventures");
  revalidatePath("/global-network");
}

export async function PUT(request: Request) {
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
  const key = typeof body.key === "string" ? body.key.trim() : "";
  const content = typeof body.content === "string" ? body.content.trim().slice(0, 3000) : "";
  const def = validKeys.get(key);
  if (!def || !content) {
    return Response.json({ error: "Invalid CMS block key or empty content." }, { status: 422 });
  }

  await ensureDatabaseTables();
  await db
    .insert(cmsBlocks)
    .values({
      key: def.key,
      section: def.section,
      label: def.label,
      content,
      updatedAt: new Date(),
      updatedBy: state.email,
    })
    .onConflictDoUpdate({
      target: cmsBlocks.key,
      set: {
        content,
        updatedAt: new Date(),
        updatedBy: state.email,
      },
    });

  revalidateCmsRoutes();
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const state = await getAdminState();
  if (state.status !== "admin") {
    return Response.json({ error: "Unauthorised" }, { status: state.status === "signed-out" ? 401 : 403 });
  }
  const url = new URL(request.url);
  const key = url.searchParams.get("key") ?? "";
  if (!validKeys.has(key)) {
    return Response.json({ error: "Unknown CMS block key." }, { status: 422 });
  }
  await ensureDatabaseTables();
  await db.delete(cmsBlocks).where(eq(cmsBlocks.key, key));
  revalidateCmsRoutes();
  return Response.json({ ok: true });
}
