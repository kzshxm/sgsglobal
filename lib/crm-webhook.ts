import "server-only";

export type CrmEventType =
  | "enquiry.created"
  | "appointment.booked"
  | "marketplace.request_created";

/**
 * Optional outbound CRM webhook bridge. When CRM_WEBHOOK_URL is configured
 * (e.g. HubSpot, Zoho, Make, Zapier, or Slack), forwards structured lead events
 * asynchronously without blocking user responses.
 */
export async function dispatchCrmWebhook(
  event: CrmEventType,
  payload: Record<string, unknown>,
): Promise<void> {
  const url = process.env.CRM_WEBHOOK_URL?.trim();
  if (!url) return;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_SECRET
          ? { "X-SGS-Webhook-Secret": process.env.CRM_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({
        event,
        source: "sgsglobal",
        timestamp: new Date().toISOString(),
        data: payload,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
  } catch (error) {
    console.warn("CRM webhook dispatch skipped:", error instanceof Error ? error.message : error);
  }
}
