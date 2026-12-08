export interface CalendarBookingInput {
  id?: string;
  name: string;
  email?: string;
  division: string;
  consultationType: string;
  preferredDate: string; // YYYY-MM-DD
  preferredSlot: string; // e.g., "10:30 EAT"
  format: string;
  notes?: string;
  organizerEmail?: string;
  statusLabel?: "REQUESTED" | "CONFIRMED";
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function formatUtcTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

export function getConsultationDurationMinutes(consultationType: string): number {
  const match = consultationType.match(/\((\d+)\s*min\)/i);
  if (match) {
    const mins = Number(match[1]);
    if (Number.isFinite(mins) && mins >= 15 && mins <= 180) return mins;
  }
  return 45;
}

export function computeConsultationUtcRange(
  preferredDate: string,
  preferredSlot: string,
  consultationType: string,
): { start: Date; end: Date; startUtc: string; endUtc: string } {
  const match = preferredSlot.match(/^(\d{2}):(\d{2})/);
  const hh = match ? match[1] : "10";
  const mm = match ? match[2] : "00";
  const start = new Date(`${preferredDate}T${hh}:${mm}:00+03:00`);
  const durationMinutes = getConsultationDurationMinutes(consultationType);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);
  return {
    start,
    end,
    startUtc: formatUtcTimestamp(start),
    endUtc: formatUtcTimestamp(end),
  };
}

export function buildConsultationIcs(booking: CalendarBookingInput): string {
  const { startUtc, endUtc } = computeConsultationUtcRange(
    booking.preferredDate,
    booking.preferredSlot,
    booking.consultationType,
  );
  const nowUtc = formatUtcTimestamp(new Date());
  const uid = `${booking.id || `${booking.preferredDate}-${booking.preferredSlot.replace(/\s+/g, "")}`}@sgsglobal.vercel.app`;
  const organizer = booking.organizerEmail || "bookings@sgsglobal.vercel.app";
  const statusLine =
    booking.statusLabel === "CONFIRMED" ? "STATUS:CONFIRMED" : "STATUS:TENTATIVE";

  const descriptionParts = [
    `Session: ${booking.consultationType}`,
    `Division: ${booking.division}`,
    `Format: ${booking.format}`,
    `Client: ${booking.name}${booking.email ? ` (${booking.email})` : ""}`,
    booking.notes?.trim() ? `Agenda: ${booking.notes.trim()}` : "",
    booking.statusLabel === "CONFIRMED"
      ? "Confirmed by Shisanya Global Solutions Limited (Nairobi, Kenya)."
      : "Requested via Shisanya Global Solutions Limited. Our team will confirm and share final meeting details.",
  ].filter(Boolean);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shisanya Global Solutions Limited//Consultation Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcsText(`SGS Consultation — ${booking.division}`)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join("\n"))}`,
    `LOCATION:${escapeIcsText(booking.format.includes("In-person") ? "Nairobi, Kenya (Shisanya Global Solutions Limited)" : `${booking.format} · Nairobi (EAT)`)}`,
    `ORGANIZER;CN=Shisanya Global Solutions Limited:mailto:${organizer}`,
    ...(booking.email
      ? [
          `ATTENDEE;CN=${escapeIcsText(booking.name)};RSVP=TRUE;PARTSTAT=NEEDS-ACTION:mailto:${booking.email}`,
        ]
      : []),
    statusLine,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export function buildGoogleCalendarUrl(booking: CalendarBookingInput): string {
  const { startUtc, endUtc } = computeConsultationUtcRange(
    booking.preferredDate,
    booking.preferredSlot,
    booking.consultationType,
  );
  const title = `SGS Consultation — ${booking.division}`;
  const details = [
    `Session: ${booking.consultationType}`,
    `Format: ${booking.format}`,
    `Requested by: ${booking.name}`,
    booking.notes?.trim() ? `Agenda: ${booking.notes.trim()}` : "",
    "Shisanya Global Solutions Limited · Nairobi, Kenya (https://sgsglobal.vercel.app)",
  ]
    .filter(Boolean)
    .join("\n");

  const location = booking.format.includes("In-person")
    ? "Nairobi, Kenya"
    : `${booking.format} (EAT / Nairobi)`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
