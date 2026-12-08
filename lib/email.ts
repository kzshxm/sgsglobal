import "server-only";
import nodemailer from "nodemailer";
import { getAuthorizedAdminEmails } from "./admin-emails";
import { buildConsultationIcs, buildGoogleCalendarUrl } from "./calendar";

const SITE_URL = "https://sgsglobal.vercel.app";

export type EmailProvider = "smtp" | "resend" | "none";

export interface EmailDeliveryStatus {
  configured: boolean;
  provider: EmailProvider;
  from: string;
  recipients: string[];
}

export interface EmailSendResult {
  ok: boolean;
  provider: EmailProvider;
  error?: string;
}

function getSmtpConfig() {
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = (process.env.SMTP_PASS?.trim() || "").replace(/\s+/g, "");
  if (!user || !pass) return null;
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  return { host, port, secure, user, pass };
}

export function getActiveEmailProvider(): EmailProvider {
  if (getSmtpConfig()) return "smtp";
  if (process.env.RESEND_API_KEY?.trim()) return "resend";
  return "none";
}

export function isEmailConfigured(): boolean {
  return getActiveEmailProvider() !== "none";
}

function getFromAddress(): string {
  const explicit = process.env.EMAIL_FROM?.trim();
  if (explicit) return explicit;
  const smtp = getSmtpConfig();
  if (smtp) return `Shisanya Global Solutions <${smtp.user}>`;
  return "Shisanya Global Solutions <onboarding@resend.dev>";
}

function extractEmailAddress(fromHeader: string): string {
  const match = fromHeader.match(/<([^>]+)>/);
  return (match ? match[1] : fromHeader).trim();
}

export function getNotificationRecipients(): string[] {
  const explicit = (process.env.NOTIFICATION_EMAIL?.trim() || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry));
  if (explicit.length > 0) return explicit;
  return getAuthorizedAdminEmails().filter((entry) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry));
}

export function getEmailDeliveryStatus(): EmailDeliveryStatus {
  const provider = getActiveEmailProvider();
  return {
    configured: provider !== "none",
    provider,
    from: getFromAddress(),
    recipients: getNotificationRecipients(),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderBrandedEmail(opts: {
  eyebrow: string;
  heading: string;
  intro: string;
  rows: readonly { label: string; value: string }[];
  note?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  footerNote?: string;
}): string {
  const rowsHtml = opts.rows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e6edf0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#627585;width:36%;vertical-align:top;">
          ${escapeHtml(r.label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #e6edf0;font-size:14px;font-weight:600;color:#10263c;vertical-align:top;">
          ${escapeHtml(r.value)}
        </td>
      </tr>`,
    )
    .join("");

  const ctasHtml =
    opts.primaryCta || opts.secondaryCta
      ? `<div style="margin-top:24px;">
          ${
            opts.primaryCta
              ? `<a href="${escapeHtml(opts.primaryCta.href)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#e3c78c;color:#0e2638;text-decoration:none;font-weight:700;font-size:14px;margin-right:10px;margin-bottom:8px;">${escapeHtml(opts.primaryCta.label)}</a>`
              : ""
          }
          ${
            opts.secondaryCta
              ? `<a href="${escapeHtml(opts.secondaryCta.href)}" style="display:inline-block;padding:11px 20px;border-radius:999px;border:1px solid #10263c;color:#10263c;text-decoration:none;font-weight:600;font-size:14px;margin-bottom:8px;">${escapeHtml(opts.secondaryCta.label)}</a>`
              : ""
          }
        </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px 12px;background:#f2f5f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#10263c;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #dce5e9;">
    <div style="background:#0e2638;padding:24px 28px;border-bottom:3px solid #c4a262;">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#e3c78c;">
        ${escapeHtml(opts.eyebrow)}
      </p>
      <h1 style="margin:0;font-family:Georgia,serif;font-size:24px;line-height:1.2;color:#ffffff;font-weight:700;">
        ${escapeHtml(opts.heading)}
      </h1>
    </div>
    <div style="padding:26px 28px;">
      <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#2e4556;">
        ${escapeHtml(opts.intro)}
      </p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e6edf0;border-radius:12px;overflow:hidden;">
        <tbody>${rowsHtml}</tbody>
      </table>
      ${
        opts.note
          ? `<p style="margin:18px 0 0;padding:12px 14px;border-left:3px solid #c4a262;background:#fbf8f0;font-size:13px;line-height:1.55;color:#4a3d20;">${escapeHtml(opts.note)}</p>`
          : ""
      }
      ${ctasHtml}
    </div>
    <div style="padding:16px 28px;background:#f7f9fa;border-top:1px solid #e6edf0;font-size:12px;color:#5f7382;line-height:1.5;">
      <strong>Shisanya Global Solutions Limited</strong> · Nairobi, Kenya<br/>
      ${escapeHtml(opts.footerNote || "Your Vision. Our Infrastructure. Global Possibilities.")}
    </div>
  </div>
</body>
</html>`;
}

interface OutgoingEmailPayload {
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  ics?: { filename: string; content: string };
}

async function sendViaSmtp(payload: OutgoingEmailPayload): Promise<EmailSendResult> {
  const smtp = getSmtpConfig();
  if (!smtp) return { ok: false, provider: "none", error: "SMTP not configured" };

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    await transporter.sendMail({
      from: getFromAddress(),
      to: payload.to.join(", "),
      ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
      ...(payload.ics
        ? {
            icalEvent: {
              filename: payload.ics.filename,
              method: "REQUEST",
              content: payload.ics.content,
            },
          }
        : {}),
    });
    return { ok: true, provider: "smtp" };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("SMTP email delivery failed:", msg);
    return { ok: false, provider: "smtp", error: msg };
  }
}

async function sendViaResend(payload: OutgoingEmailPayload): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, provider: "none", error: "Resend not configured" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: getFromAddress(),
        to: payload.to,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        ...(payload.ics
          ? {
              attachments: [
                {
                  filename: payload.ics.filename,
                  content: Buffer.from(payload.ics.content, "utf-8").toString("base64"),
                  content_type: "text/calendar; charset=utf-8; method=REQUEST",
                },
              ],
            }
          : {}),
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error("Resend email delivery failed:", response.status, errText.slice(0, 300));
      return { ok: false, provider: "resend", error: `HTTP ${response.status}: ${errText.slice(0, 220)}` };
    }
    return { ok: true, provider: "resend" };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Resend email error:", msg);
    return { ok: false, provider: "resend", error: msg };
  } finally {
    clearTimeout(timer);
  }
}

async function sendTransactionalEmail(payload: OutgoingEmailPayload): Promise<EmailSendResult> {
  if (payload.to.length === 0) {
    return { ok: false, provider: getActiveEmailProvider(), error: "No recipient email provided." };
  }
  const provider = getActiveEmailProvider();
  if (provider === "smtp") return sendViaSmtp(payload);
  if (provider === "resend") return sendViaResend(payload);
  return {
    ok: false,
    provider: "none",
    error: "No email provider configured. Set SMTP_USER + SMTP_PASS (Gmail App Password) or RESEND_API_KEY in Vercel.",
  };
}

export async function sendAppointmentEmails(booking: {
  id: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  division: string;
  consultationType: string;
  preferredDate: string;
  preferredSlot: string;
  format: string;
  notes: string;
}): Promise<{ configured: boolean; clientSent: boolean; adminSent: boolean }> {
  const configured = isEmailConfigured();
  if (!configured) {
    return { configured: false, clientSent: false, adminSent: false };
  }

  const organizerEmail = extractEmailAddress(getFromAddress());
  const icsContent = buildConsultationIcs({
    ...booking,
    organizerEmail,
    statusLabel: "REQUESTED",
  });
  const ics = {
    filename: `sgs-consultation-${booking.preferredDate}.ics`,
    content: icsContent,
  };
  const googleCalUrl = buildGoogleCalendarUrl(booking);

  const clientRows = [
    { label: "SGS Division", value: booking.division },
    { label: "Session Type", value: booking.consultationType },
    { label: "Preferred Slot", value: `${booking.preferredDate} · ${booking.preferredSlot} (UTC+3)` },
    { label: "Meeting Format", value: booking.format },
    ...(booking.organisation ? [{ label: "Organisation", value: booking.organisation }] : []),
    ...(booking.notes ? [{ label: "Agenda / Notes", value: booking.notes }] : []),
  ];

  const adminRows = [
    { label: "Client Name", value: booking.name },
    { label: "Client Email", value: booking.email },
    ...(booking.phone ? [{ label: "Phone / WhatsApp", value: booking.phone }] : []),
    ...clientRows,
  ];

  const recipients = getNotificationRecipients();
  const replyToAdmin = recipients[0];

  const [clientRes, adminRes] = await Promise.all([
    sendTransactionalEmail({
      to: [booking.email],
      ...(replyToAdmin ? { replyTo: replyToAdmin } : {}),
      subject: `SGS Consultation Request Received — ${booking.preferredDate} at ${booking.preferredSlot}`,
      html: renderBrandedEmail({
        eyebrow: "Consultation Booking · Shisanya Global Solutions",
        heading: "Your consultation request is received.",
        intro: `Hello ${booking.name}, thank you for scheduling with Shisanya Global Solutions Limited. A calendar hold (.ics) is attached to this email, and our Nairobi team will confirm your final meeting link within 1 business day.`,
        rows: clientRows,
        note: "Need to adjust your time? Simply reply to this email and our team will coordinate a new slot.",
        primaryCta: { label: "Add to Google Calendar", href: googleCalUrl },
        secondaryCta: { label: "Visit SGS Global", href: SITE_URL },
      }),
      text: [
        `Hello ${booking.name},`,
        "",
        "Your consultation request with Shisanya Global Solutions Limited has been received.",
        `Division: ${booking.division}`,
        `Session: ${booking.consultationType}`,
        `Preferred slot: ${booking.preferredDate} at ${booking.preferredSlot} (EAT / UTC+3)`,
        `Format: ${booking.format}`,
        "",
        `Add to Google Calendar: ${googleCalUrl}`,
        "A .ics calendar invite is attached to this email. Our team will confirm within 1 business day.",
      ].join("\n"),
      ics,
    }),
    recipients.length > 0
      ? sendTransactionalEmail({
          to: recipients,
          replyTo: booking.email,
          subject: `New Consultation Booking: ${booking.name} (${booking.division} · ${booking.preferredDate})`,
          html: renderBrandedEmail({
            eyebrow: "New Consultation Booking · SGS Admin Alert",
            heading: `${booking.name} requested a consultation`,
            intro: `A new consultation slot was requested via ${SITE_URL}/book. Reply directly to this email to reach ${booking.name}, or confirm the booking in the SGS Operations Console.`,
            rows: adminRows,
            primaryCta: {
              label: "Manage in SGS Admin",
              href: `${SITE_URL}/admin?tab=appointments`,
            },
            secondaryCta: { label: "Add to Google Calendar", href: googleCalUrl },
          }),
          text: [
            `New consultation booking from ${booking.name} (${booking.email})`,
            `Phone: ${booking.phone || "Not provided"}`,
            `Organisation: ${booking.organisation || "Not provided"}`,
            `Division: ${booking.division}`,
            `Session: ${booking.consultationType}`,
            `Preferred slot: ${booking.preferredDate} at ${booking.preferredSlot}`,
            `Format: ${booking.format}`,
            booking.notes ? `Notes: ${booking.notes}` : "",
            `Manage in Admin: ${SITE_URL}/admin?tab=appointments`,
          ]
            .filter(Boolean)
            .join("\n"),
          ics,
        })
      : Promise.resolve({ ok: false, provider: getActiveEmailProvider() }),
  ]);

  return { configured, clientSent: clientRes.ok, adminSent: adminRes.ok };
}

export async function sendAppointmentConfirmedEmail(booking: {
  id: string;
  name: string;
  email: string;
  division: string;
  consultationType: string;
  preferredDate: string;
  preferredSlot: string;
  format: string;
  notes: string;
}): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  const organizerEmail = extractEmailAddress(getFromAddress());
  const icsContent = buildConsultationIcs({
    ...booking,
    organizerEmail,
    statusLabel: "CONFIRMED",
  });
  const ics = {
    filename: `sgs-consultation-confirmed-${booking.preferredDate}.ics`,
    content: icsContent,
  };
  const googleCalUrl = buildGoogleCalendarUrl(booking);
  const recipients = getNotificationRecipients();
  const rows = [
    { label: "SGS Division", value: booking.division },
    { label: "Session Type", value: booking.consultationType },
    { label: "Confirmed Slot", value: `${booking.preferredDate} · ${booking.preferredSlot} (UTC+3)` },
    { label: "Format", value: booking.format },
  ];

  const [clientRes] = await Promise.all([
    sendTransactionalEmail({
      to: [booking.email],
      ...(recipients[0] ? { replyTo: recipients[0] } : {}),
      subject: `Confirmed: SGS Consultation — ${booking.preferredDate} at ${booking.preferredSlot}`,
      html: renderBrandedEmail({
        eyebrow: "Booking Confirmed · Shisanya Global Solutions",
        heading: "Your SGS consultation is confirmed.",
        intro: `Hello ${booking.name}, your consultation with Shisanya Global Solutions Limited has been confirmed. Your confirmed calendar invite is attached below.`,
        rows,
        primaryCta: { label: "Add to Google Calendar", href: googleCalUrl },
      }),
      text: [
        `Hello ${booking.name},`,
        "",
        "Your consultation with Shisanya Global Solutions Limited is confirmed:",
        `Division: ${booking.division}`,
        `Session: ${booking.consultationType}`,
        `Confirmed slot: ${booking.preferredDate} at ${booking.preferredSlot} (EAT)`,
        `Format: ${booking.format}`,
        `Add to Google Calendar: ${googleCalUrl}`,
      ].join("\n"),
      ics,
    }),
    recipients.length > 0
      ? sendTransactionalEmail({
          to: recipients,
          replyTo: booking.email,
          subject: `Confirmed Consultation Copy: ${booking.name} (${booking.preferredDate} · ${booking.preferredSlot})`,
          html: renderBrandedEmail({
            eyebrow: "Booking Confirmed · SGS Calendar Copy",
            heading: `Consultation confirmed with ${booking.name}`,
            intro: `You marked this consultation as confirmed in SGS Admin. Both ${booking.email} and your SGS inbox have received the confirmed calendar invite.`,
            rows: [{ label: "Client", value: `${booking.name} (${booking.email})` }, ...rows],
            primaryCta: { label: "Add to Google Calendar", href: googleCalUrl },
          }),
          text: `Confirmed consultation with ${booking.name} (${booking.email}) on ${booking.preferredDate} at ${booking.preferredSlot} (${booking.division}).`,
          ics,
        })
      : Promise.resolve({ ok: false, provider: getActiveEmailProvider() }),
  ]);

  return clientRes.ok;
}

export async function sendEnquiryEmails(enquiry: {
  name: string;
  email: string;
  organisation: string;
  focus: string;
  message: string;
}): Promise<{ configured: boolean; clientSent: boolean; adminSent: boolean }> {
  const configured = isEmailConfigured();
  if (!configured) return { configured: false, clientSent: false, adminSent: false };

  const recipients = getNotificationRecipients();
  const rows = [
    { label: "Name", value: enquiry.name },
    { label: "Email", value: enquiry.email },
    ...(enquiry.organisation ? [{ label: "Organisation", value: enquiry.organisation }] : []),
    { label: "Area of Interest", value: enquiry.focus },
    { label: "Message", value: enquiry.message },
  ];

  const [clientRes, adminRes] = await Promise.all([
    sendTransactionalEmail({
      to: [enquiry.email],
      ...(recipients[0] ? { replyTo: recipients[0] } : {}),
      subject: "We received your enquiry — Shisanya Global Solutions Limited",
      html: renderBrandedEmail({
        eyebrow: "Enquiry Confirmation · Shisanya Global Solutions",
        heading: "Thank you for contacting SGS.",
        intro: `Hello ${enquiry.name}, we have received your enquiry regarding ${enquiry.focus}. Our team in Nairobi will review your message and respond directly.`,
        rows: [
          { label: "Area of Interest", value: enquiry.focus },
          { label: "Summary", value: enquiry.message },
        ],
        primaryCta: { label: "Or book a consultation slot", href: `${SITE_URL}/book` },
      }),
      text: `Hello ${enquiry.name},\n\nWe have received your enquiry regarding ${enquiry.focus}. Our Nairobi team will follow up directly.\n\nBook a consultation anytime: ${SITE_URL}/book`,
    }),
    recipients.length > 0
      ? sendTransactionalEmail({
          to: recipients,
          replyTo: enquiry.email,
          subject: `New Website Enquiry: ${enquiry.name} (${enquiry.focus})`,
          html: renderBrandedEmail({
            eyebrow: "New CRM Lead · SGS Admin Alert",
            heading: `New enquiry from ${enquiry.name}`,
            intro: `A new enquiry was submitted on ${SITE_URL}. Reply directly to this email or manage the lead in your CRM pipeline.`,
            rows,
            primaryCta: { label: "Open CRM Lead Pipeline", href: `${SITE_URL}/admin?tab=crm` },
          }),
          text: `New enquiry from ${enquiry.name} (${enquiry.email})\nOrganisation: ${enquiry.organisation || "Not provided"}\nFocus: ${enquiry.focus}\n\n${enquiry.message}\n\nAdmin: ${SITE_URL}/admin?tab=crm`,
        })
      : Promise.resolve({ ok: false, provider: getActiveEmailProvider() }),
  ]);

  return { configured, clientSent: clientRes.ok, adminSent: adminRes.ok };
}

export async function sendMarketplaceRequestEmails(req: {
  listingTitle: string;
  requestType: string;
  name: string;
  email: string;
  organisation: string;
  notes: string;
}): Promise<{ configured: boolean; clientSent: boolean; adminSent: boolean }> {
  const configured = isEmailConfigured();
  if (!configured) return { configured: false, clientSent: false, adminSent: false };

  const recipients = getNotificationRecipients();
  const rows = [
    { label: "Concept Listing", value: req.listingTitle },
    { label: "Request Pathway", value: req.requestType.replace(/_/g, " ") },
    { label: "Name", value: req.name },
    { label: "Email", value: req.email },
    ...(req.organisation ? [{ label: "Organisation", value: req.organisation }] : []),
    ...(req.notes ? [{ label: "Notes", value: req.notes }] : []),
  ];

  const [clientRes, adminRes] = await Promise.all([
    sendTransactionalEmail({
      to: [req.email],
      ...(recipients[0] ? { replyTo: recipients[0] } : {}),
      subject: `SGS Opportunity Exchange — NDA & Access Request Received (${req.listingTitle})`,
      html: renderBrandedEmail({
        eyebrow: "Opportunity Exchange · Buyer Verification",
        heading: "Your NDA & blueprint request is logged.",
        intro: `Hello ${req.name}, we have recorded your request for ${req.listingTitle}. Our Opportunity Exchange team will review your details and send the Non-Disclosure Agreement and next-step documentation.`,
        rows: rows.slice(0, 2),
        primaryCta: {
          label: "Book an Exchange Buyer Briefing",
          href: `${SITE_URL}/book?division=04+SGS+Exchange`,
        },
      }),
      text: `Hello ${req.name},\n\nWe have received your Opportunity Exchange request for ${req.listingTitle}. Our team will follow up with NDA documentation.\n\nBook a briefing: ${SITE_URL}/book?division=04+SGS+Exchange`,
    }),
    recipients.length > 0
      ? sendTransactionalEmail({
          to: recipients,
          replyTo: req.email,
          subject: `New Exchange NDA Request: ${req.name} — ${req.listingTitle}`,
          html: renderBrandedEmail({
            eyebrow: "Opportunity Exchange · New Buyer Request",
            heading: `${req.name} requested access to ${req.listingTitle}`,
            intro: "Review buyer details and send the confidentiality agreement from the SGS Operations Console.",
            rows,
            primaryCta: {
              label: "Review in Opportunity Exchange Admin",
              href: `${SITE_URL}/admin?tab=marketplace`,
            },
          }),
          text: `New Opportunity Exchange request from ${req.name} (${req.email}) for ${req.listingTitle} (${req.requestType}).\n\nAdmin: ${SITE_URL}/admin?tab=marketplace`,
        })
      : Promise.resolve({ ok: false, provider: getActiveEmailProvider() }),
  ]);

  return { configured, clientSent: clientRes.ok, adminSent: adminRes.ok };
}

export async function sendTestNotificationEmail(recipientEmail: string): Promise<EmailSendResult> {
  const status = getEmailDeliveryStatus();
  if (!status.configured) {
    return {
      ok: false,
      provider: "none",
      error:
        "No email provider configured yet. Set SMTP_USER + SMTP_PASS (Gmail App Password) or RESEND_API_KEY in Vercel Environment Variables and redeploy.",
    };
  }

  return sendTransactionalEmail({
    to: [recipientEmail],
    subject: "SGS Global Email Delivery Test — Active & Working",
    html: renderBrandedEmail({
      eyebrow: "SGS Operations Console · Delivery Verification",
      heading: "Live email notifications are working.",
      intro: `This test confirms that Shisanya Global Solutions Limited (${SITE_URL}) is successfully delivering automated emails to both clients and your SGS team inbox.`,
      rows: [
        { label: "Active Provider", value: status.provider === "smtp" ? "Gmail / SMTP" : "Resend API" },
        { label: "Sender Address", value: status.from },
        { label: "Admin Recipients", value: status.recipients.join(", ") || recipientEmail },
        { label: "Covered Flows", value: "Consultations (.ics invites), Enquiries & Opportunity Exchange NDA Requests" },
      ],
      primaryCta: { label: "Open SGS Operations Console", href: `${SITE_URL}/admin` },
    }),
    text: `Live email notifications on ${SITE_URL} are working via ${status.provider}.`,
  });
}
