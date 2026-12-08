import "server-only";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { getMigrations } from "better-auth/db/migration";
import { getAuthorizedAdminEmails, isAdminEmail } from "./admin-emails";
import { pool } from "./db";

const PRODUCTION_SITE_URL = "https://sgsglobal.vercel.app";

export interface AuthConfigStatus {
  configured: boolean;
  hasDatabase: boolean;
  hasSecret: boolean;
  hasAdminEmails: boolean;
  missing: string[];
}

export function getAuthConfigStatus(): AuthConfigStatus {
  const hasDatabase = Boolean(process.env.DATABASE_URL?.trim());
  const hasSecret = Boolean(process.env.BETTER_AUTH_SECRET?.trim());
  const hasAdminEmails = getAuthorizedAdminEmails().length > 0;
  const missing: string[] = [];
  if (!hasDatabase) missing.push("DATABASE_URL");
  if (!hasSecret) missing.push("BETTER_AUTH_SECRET");
  if (!hasAdminEmails) missing.push("ADMIN_EMAILS");
  return {
    configured: hasDatabase && hasSecret,
    hasDatabase,
    hasSecret,
    hasAdminEmails,
    missing,
  };
}

function createAuthInstance() {
  return betterAuth({
    database: pool,
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL:
      process.env.BETTER_AUTH_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : process.env.NODE_ENV === "production"
            ? PRODUCTION_SITE_URL
            : process.env.V0_RUNTIME_URL),
    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
    },
    databaseHooks: {
      user: {
        create: {
          // Only addresses in the SGS admin allowlist may register; this site has no public accounts.
          before: async (user) => {
            if (!isAdminEmail(user.email)) {
              throw new APIError("FORBIDDEN", { message: "This email is not authorised for admin access." });
            }
            return {
              data: {
                ...user,
                email: user.email.trim().toLowerCase(),
              },
            };
          },
        },
      },
    },
    trustedOrigins: [
      ...(process.env.NODE_ENV === "development"
        ? [
            "http://localhost:3000",
            ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
            ...(process.env.V0_DEV_APP_URL ? [process.env.V0_DEV_APP_URL] : []),
            ...(process.env.V0_BUILD_URL ? [process.env.V0_BUILD_URL] : []),
            ...(process.env.V0_SANDBOX_URL ? [process.env.V0_SANDBOX_URL] : []),
          ]
        : []),
      ...(process.env.NODE_ENV === "production"
        ? [
            PRODUCTION_SITE_URL,
            ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
            ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
            ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
              ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
              : []),
          ]
        : []),
    ],
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },
    ...(process.env.NODE_ENV === "development"
      ? {
          advanced: {
            defaultCookieAttributes: {
              sameSite: "none" as const,
              secure: true,
            },
          },
        }
      : {}),
  });
}

type AuthInstance = ReturnType<typeof createAuthInstance>;

let cachedAuth: AuthInstance | null = null;
let migratedPromise: Promise<void> | null = null;

export function getAuth(): AuthInstance | null {
  const status = getAuthConfigStatus();
  if (!status.configured) return null;
  if (!cachedAuth) {
    cachedAuth = createAuthInstance();
  }
  return cachedAuth;
}

/**
 * Automatically creates/updates Better Auth's Postgres tables (user, session, account, verification)
 * once per server instance so fresh Vercel Postgres / Neon databases work with zero manual CLI steps.
 */
export async function ensureBetterAuthTables(): Promise<void> {
  const instance = getAuth();
  if (!instance) return;
  if (!migratedPromise) {
    migratedPromise = (async () => {
      try {
        const { runMigrations } = await getMigrations(instance.options);
        await runMigrations();
      } catch (error) {
        migratedPromise = null;
        throw error;
      }
    })();
  }
  await migratedPromise;
}
