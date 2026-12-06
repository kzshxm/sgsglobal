import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import { isAdminEmail } from "./admin-emails";

export async function getAdminState() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return { status: "signed-out" as const };
  if (!isAdminEmail(session.user.email)) return { status: "forbidden" as const, email: session.user.email };
  return { status: "admin" as const, email: session.user.email };
}
