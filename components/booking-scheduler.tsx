"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Icon } from "./icons";

const divisionOptions = [
  "01 SGS Advisory",
  "02 SGS Operations",
  "03 SGS Digital",
  "04 SGS Exchange",
  "05 SGS Venture Studio",
  "06 SGS Ventures",
  "07 SGS Global Network",
] as const;

const consultationTypes = [
  {
    label: "Discovery Advisory Consultation (30 min)",
    detail: "Clarify strategic priorities, structure or market entry options.",
  },
  {
    label: "Venture Studio Blueprint Review (45 min)",
    detail: "Scope an SGS Enterprise Blueprint, licensing pathway or concept packaging.",
  },
  {
    label: "Opportunity Exchange Buyer Briefing (30 min)",
    detail: "Discuss verified buyer access, NDA data rooms and target capital range.",
  },
  {
    label: "Operations & Digital Scoping (45 min)",
    detail: "Review managed operations, staffing, software, AI or brand buildout.",
  },
] as const;

const timeSlots = [
  "09:00 EAT",
  "10:30 EAT",
  "12:00 EAT",
  "14:30 EAT",
  "16:00 EAT",
] as const;

const meetingFormats = [
  "Video call (Google Meet / Zoom)",
  "Phone / WhatsApp call",
  "In-person (Nairobi)",
] as const;

function getUpcomingWeekdays(count = 10): { iso: string; label: string; shortDay: string }[] {
  const days: { iso: string; label: string; shortDay: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  const labelFmt = new Intl.DateTimeFormat("en-KE", { month: "short", day: "numeric" });
  const dayFmt = new Intl.DateTimeFormat("en-KE", { weekday: "short" });

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, "0");
      const dd = String(cursor.getDate()).padStart(2, "0");
      days.push({
        iso: `${yyyy}-${mm}-${dd}`,
        label: labelFmt.format(cursor),
        shortDay: dayFmt.format(cursor),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function buildIcsFile(booking: {
  consultationType: string;
  division: string;
  preferredDate: string;
  preferredSlot: string;
  format: string;
  name: string;
}) {
  const hourMatch = booking.preferredSlot.match(/^(\d{2}):(\d{2})/);
  const hh = hourMatch ? Number(hourMatch[1]) : 10;
  const mm = hourMatch ? Number(hourMatch[2]) : 0;
  const datePart = booking.preferredDate.replace(/-/g, "");
  // Convert EAT (UTC+3) to UTC for clean universal .ics import
  const startUtcHour = String(Math.max(0, hh - 3)).padStart(2, "0");
  const startUtcMin = String(mm).padStart(2, "0");
  const endDate = new Date(`${booking.preferredDate}T${String(hh).padStart(2, "0")}:${startUtcMin}:00+03:00`);
  endDate.setMinutes(endDate.getMinutes() + 45);
  const pad = (n: number) => String(n).padStart(2, "0");
  const endUtc = `${endDate.getUTCFullYear()}${pad(endDate.getUTCMonth() + 1)}${pad(endDate.getUTCDate())}T${pad(endDate.getUTCHours())}${pad(endDate.getUTCMinutes())}00Z`;
  const startUtc = `${datePart}T${startUtcHour}${startUtcMin}00Z`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shisanya Global Solutions Limited//Consultation//EN",
    "BEGIN:VEVENT",
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:SGS Consultation — ${booking.division}`,
    `DESCRIPTION:${booking.consultationType} (${booking.format}) requested by ${booking.name}. Pending confirmation from Shisanya Global Solutions Limited.`,
    "LOCATION:Nairobi / Online",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function DivisionParamSync({ onDivision }: { onDivision: (val: string) => void }) {
  const params = useSearchParams();
  const division = params.get("division");
  useEffect(() => {
    if (division && (divisionOptions as readonly string[]).includes(division)) {
      onDivision(division);
    }
  }, [division, onDivision]);
  return null;
}

export function BookingScheduler({ externalUrl }: { externalUrl?: string }) {
  const upcomingDays = useMemo(() => getUpcomingWeekdays(10), []);
  const [division, setDivision] = useState<string>(divisionOptions[0]);
  const [consultationType, setConsultationType] = useState<string>(consultationTypes[0].label);
  const [preferredDate, setPreferredDate] = useState<string>(upcomingDays[0]?.iso ?? "");
  const [preferredSlot, setPreferredSlot] = useState<string>(timeSlots[1]);
  const [format, setFormat] = useState<string>(meetingFormats[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [confirmed, setConfirmed] = useState<{
    name: string;
    email: string;
    division: string;
    consultationType: string;
    preferredDate: string;
    preferredSlot: string;
    format: string;
  } | null>(null);
  const requestId = useRef("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fd = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setStatus("sending");
    setErrorText("");

    const payload = {
      id: requestId.current,
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      organisation: String(fd.get("organisation") || "").trim(),
      division,
      consultationType,
      preferredDate,
      preferredSlot,
      format,
      notes: String(fd.get("notes") || "").trim(),
      website: String(fd.get("website") || ""),
      consent: fd.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { booked?: boolean; error?: string };
      if (!response.ok || !result.booked) {
        throw new Error(result.error || "Could not submit your booking request. Please try again.");
      }
      setConfirmed({
        name: payload.name,
        email: payload.email,
        division: payload.division,
        consultationType: payload.consultationType,
        preferredDate: payload.preferredDate,
        preferredSlot: payload.preferredSlot,
        format: payload.format,
      });
      setStatus("done");
      form.reset();
      requestId.current = "";
    } catch (err) {
      setErrorText(
        err instanceof Error && !/fetch|json|token/i.test(err.message)
          ? err.message
          : "Connection interrupted. Your selections are preserved—please try again.",
      );
      setStatus("error");
    }
  }

  function downloadIcs() {
    if (!confirmed) return;
    const content = buildIcsFile(confirmed);
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sgs-consultation-${confirmed.preferredDate}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="surface-band surface-warm" id="scheduler" aria-labelledby="scheduler-heading">
      <Suspense fallback={null}>
        <DivisionParamSync onDivision={setDivision} />
      </Suspense>

      <div className="wrap section booking-layout">
        <div className="booking-sidebar">
          <p className="eyebrow">
            <i /> Consultation details
          </p>
          <h2 id="scheduler-heading">
            Choose a focus &amp; <em>preferred time.</em>
          </h2>
          <p className="section-lead">
            All consultations operate on East Africa Time (EAT, UTC+3) with video, phone and
            Nairobi in-person options for domestic, regional and diaspora clients.
          </p>

          <div className="booking-type-list" role="radiogroup" aria-label="Consultation type">
            {consultationTypes.map((item) => {
              const selected = consultationType === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={selected ? "booking-type-card is-selected" : "booking-type-card"}
                  onClick={() => setConsultationType(item.label)}
                >
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </button>
              );
            })}
          </div>

          {externalUrl && (
            <div className="disclosure-callout">
              <Icon name="compass" />
              <div>
                <strong>Prefer instant calendar sync?</strong>
                <p>
                  You can also pick a live slot directly on our external calendar:{" "}
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Open live calendar
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="booking-panel">
          {status === "done" && confirmed ? (
            <div className="booking-confirmed" role="status">
              <Icon name="check" />
              <h3>Consultation request received.</h3>
              <p>
                Thank you, <strong>{confirmed.name}</strong>. Your preferred slot has been recorded
                with Shisanya Global Solutions Limited. We will confirm or coordinate the meeting
                link via <strong>{confirmed.email}</strong>.
              </p>
              <dl className="modal-metrics">
                <div>
                  <dt>Division</dt>
                  <dd>{confirmed.division}</dd>
                </div>
                <div>
                  <dt>Session</dt>
                  <dd>{confirmed.consultationType}</dd>
                </div>
                <div>
                  <dt>Preferred slot</dt>
                  <dd>
                    {confirmed.preferredDate} · {confirmed.preferredSlot}
                  </dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>{confirmed.format}</dd>
                </div>
              </dl>
              <div className="hero-actions">
                <button type="button" className="btn gold" onClick={downloadIcs}>
                  Download calendar invite (.ics)
                </button>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setStatus("idle");
                    setConfirmed(null);
                  }}
                >
                  Book another session
                </button>
              </div>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <label>
                Primary SGS Division
                <select
                  name="division"
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                >
                  {divisionOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <span className="booking-field-label">Select a preferred weekday</span>
                <div className="slot-grid date-grid" role="radiogroup" aria-label="Preferred date">
                  {upcomingDays.map((day) => {
                    const active = preferredDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={active ? "slot-chip is-selected" : "slot-chip"}
                        onClick={() => setPreferredDate(day.iso)}
                      >
                        <small>{day.shortDay}</small>
                        <strong>{day.label}</strong>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="booking-field-label">Select a preferred time (EAT / Nairobi)</span>
                <div className="slot-grid time-grid" role="radiogroup" aria-label="Preferred time">
                  {timeSlots.map((slot) => {
                    const active = preferredSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={active ? "slot-chip is-selected" : "slot-chip"}
                        onClick={() => setPreferredSlot(slot)}
                      >
                        <strong>{slot}</strong>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label>
                Preferred meeting format
                <select name="format" value={format} onChange={(e) => setFormat(e.target.value)}>
                  {meetingFormats.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              <div className="field-pair">
                <label>
                  Your name
                  <input required name="name" autoComplete="name" maxLength={100} />
                </label>
                <label>
                  Email address
                  <input required type="email" name="email" autoComplete="email" maxLength={254} />
                </label>
              </div>

              <div className="field-pair">
                <label>
                  Phone / WhatsApp <span className="optional-light">(optional)</span>
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
                <label>
                  Organisation <span className="optional-light">(optional)</span>
                  <input name="organisation" autoComplete="organization" maxLength={130} />
                </label>
              </div>

              <label>
                Brief agenda or goals <span className="optional-light">(optional)</span>
                <textarea
                  name="notes"
                  rows={3}
                  maxLength={1200}
                  placeholder="Share context on your venture, decision or target geography..."
                />
              </label>

              <label className="trap" aria-hidden="true">
                Website
                <input tabIndex={-1} autoComplete="off" name="website" />
              </label>

              <label className="consent consent-light">
                <input type="checkbox" required name="consent" />
                <span>
                  I agree that SGS may use these details to schedule and confirm my consultation
                  under the{" "}
                  <Link href="/privacy" className="inline-legal-link">
                    Privacy &amp; Data-Handling Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms" className="inline-legal-link">
                    Terms of Use
                  </Link>
                  . I may request access or deletion at any time.
                </span>
              </label>

              {errorText && (
                <p role="alert" className="error-light">
                  {errorText}
                </p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn gold">
                {status === "sending" ? "Submitting request…" : "Request consultation slot"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
