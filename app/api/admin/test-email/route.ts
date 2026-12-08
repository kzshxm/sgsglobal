import { getAdminState } from "../../../../lib/admin-session";
import { sendTestNotificationEmail } from "../../../../lib/email";

export async function POST() {
  const state = await getAdminState();
  if (state.status !== "admin") {
    return Response.json(
      { error: "Unauthorised" },
      { status: state.status === "signed-out" ? 401 : 403 },
    );
  }

  const result = await sendTestNotificationEmail(state.email);
  if (!result.ok) {
    return Response.json(
      {
        ok: false,
        provider: result.provider,
        recipient: state.email,
        error: result.error || "Test email could not be delivered.",
      },
      { status: result.provider === "none" ? 503 : 502 },
    );
  }

  return Response.json({
    ok: true,
    provider: result.provider,
    recipient: state.email,
  });
}
