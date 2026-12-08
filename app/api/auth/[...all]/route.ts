import { toNextJsHandler } from "better-auth/next-js";
import { ensureBetterAuthTables, getAuth } from "../../../../lib/auth";

async function handleAuth(method: "GET" | "POST", request: Request) {
  const auth = getAuth();
  if (!auth) {
    return Response.json(
      {
        error:
          "Admin authentication is not yet configured. Set DATABASE_URL, BETTER_AUTH_SECRET and ADMIN_EMAILS in Vercel Environment Variables.",
      },
      { status: 503 },
    );
  }
  try {
    await ensureBetterAuthTables();
    const handlers = toNextJsHandler(auth);
    return method === "GET" ? handlers.GET(request) : handlers.POST(request);
  } catch (error) {
    console.error("Auth route error:", error);
    return Response.json(
      { error: "Unable to reach the authentication database. Check DATABASE_URL and try again." },
      { status: 503 },
    );
  }
}

export function GET(request: Request) {
  return handleAuth("GET", request);
}

export function POST(request: Request) {
  return handleAuth("POST", request);
}
