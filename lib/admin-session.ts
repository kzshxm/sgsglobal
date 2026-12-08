import "server-only";
import { headers } from "next/headers";
import { isAdminEmail } from "./admin-emails";
import {
  ensureBetterAuthTables,
  getAuth,
  getAuthConfigStatus,
  type AuthConfigStatus,
} from "./auth";

export type AdminState =
  | { status: "unconfigured"; config: AuthConfigStatus }
  | { status: "db-error"; config: AuthConfigStatus; message: string }
  | { status: "signed-out" }
  | { status: "forbidden"; email: string }
  | { status: "admin"; email: string };

export async function getAdminState(): Promise<AdminState> {
  const config = getAuthConfigStatus();
  const auth = getAuth();
  if (!config.configured || !auth) {
    return { status: "unconfigured", config };
  }

  try {
    await ensureBetterAuthTables();
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return { status: "signed-out" };
    if (!isAdminEmail(session.user.email)) {
      return { status: "forbidden", email: session.user.email };
    }
    return { status: "admin", email: session.user.email };
  } catch (error) {
    console.error("Admin session check failed:", error);
    return {
      status: "db-error",
      config,
      message:
        error instanceof Error
          ? error.message
          : "Could not connect to PostgreSQL to verify your admin session.",
    };
  }
}
