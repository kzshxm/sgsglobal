import Link from "next/link";
import { redirect } from "next/navigation";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { AppointmentsPanel } from "../../components/admin/appointments-panel";
import { CmsPanel, type AdminCmsBlock } from "../../components/admin/cms-panel";
import { EmailTestButton } from "../../components/admin/email-test-button";
import { EnquiryFilters } from "../../components/admin/enquiry-filters";
import { EnquiryList } from "../../components/admin/enquiry-list";
import { MarketplacePanel } from "../../components/admin/marketplace-panel";
import { AdminSetupNotice } from "../../components/admin/setup-notice";
import { SignOutButton } from "../../components/admin/sign-out-button";
import { getAdminState } from "../../lib/admin-session";
import { defaultCmsDefinitions } from "../../lib/cms";
import { db } from "../../lib/db";
import { ensureDatabaseTables } from "../../lib/db/ensure-tables";
import {
  appointments,
  cmsBlocks,
  enquiries,
  enquiryStatuses,
  marketplaceRequests,
  type EnquiryStatus,
} from "../../lib/db/schema";
import { getEmailDeliveryStatus } from "../../lib/email";
import { getAllMarketplaceListingsAdmin } from "../../lib/marketplace-data";
import { focusOptions } from "../../lib/services";

export const dynamic = "force-dynamic";

const PAGE_LIMIT = 200;

type AdminTab = "crm" | "appointments" | "cms" | "marketplace";
const validTabs: readonly AdminTab[] = ["crm", "appointments", "cms", "marketplace"];

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{
    tab?: string | string[];
    q?: string | string[];
    focus?: string | string[];
    status?: string | string[];
  }>;
}) {
  const state = await getAdminState();
  if (state.status === "unconfigured") {
    return <AdminSetupNotice config={state.config} />;
  }
  if (state.status === "db-error") {
    return <AdminSetupNotice config={state.config} dbError={state.message} />;
  }
  if (state.status === "signed-out") redirect("/admin/sign-in");
  if (state.status === "forbidden") {
    return (
      <main className="admin-auth">
        <div className="admin-auth-card">
          <h1>No access</h1>
          <p className="admin-muted">
            {state.email} isn&apos;t authorised to view the SGS Admin portal. Sign out and use an
            authorised account.
          </p>
          <SignOutButton className="admin-button" />
        </div>
      </main>
    );
  }

  await ensureDatabaseTables();

  const params = await searchParams;
  const tabParam = typeof params.tab === "string" ? params.tab : "crm";
  const activeTab: AdminTab = (validTabs as readonly string[]).includes(tabParam)
    ? (tabParam as AdminTab)
    : "crm";

  const q = (typeof params.q === "string" ? params.q : "").trim().slice(0, 100);
  const focusParam = typeof params.focus === "string" ? params.focus : "";
  const focus = focusOptions.includes(focusParam) ? focusParam : "";
  const statusParam = typeof params.status === "string" ? params.status : "";
  const status = enquiryStatuses.includes(statusParam as EnquiryStatus) ? statusParam : "";

  const [[{ totalEnquiries }], [{ totalAppointments }], [{ totalRequests }], [{ totalCms }]] =
    await Promise.all([
      db.select({ totalEnquiries: count() }).from(enquiries),
      db.select({ totalAppointments: count() }).from(appointments),
      db.select({ totalRequests: count() }).from(marketplaceRequests),
      db.select({ totalCms: count() }).from(cmsBlocks),
    ]);

  const webhookConfigured = Boolean(process.env.CRM_WEBHOOK_URL?.trim());
  const emailStatus = getEmailDeliveryStatus();

  let enquiryRows: {
    id: string;
    receivedAt: string;
    name: string;
    email: string;
    organisation: string;
    focus: string;
    message: string;
    status: string;
    notes: string;
  }[] = [];
  let filteredEnquiryCount = totalEnquiries;

  let appointmentRows: {
    id: string;
    createdAt: string;
    name: string;
    email: string;
    phone: string;
    organisation: string;
    division: string;
    consultationType: string;
    preferredDate: string;
    preferredSlot: string;
    timezone: string;
    format: string;
    notes: string;
    status: string;
  }[] = [];

  let adminCmsBlocks: AdminCmsBlock[] = [];
  let adminListings: Awaited<ReturnType<typeof getAllMarketplaceListingsAdmin>> = [];
  let adminRequests: {
    id: string;
    createdAt: string;
    listingId: string;
    listingTitle: string;
    requestType: string;
    name: string;
    email: string;
    organisation: string;
    ndaAccepted: boolean;
    notes: string;
    status: string;
  }[] = [];

  if (activeTab === "crm") {
    const conditions: SQL[] = [];
    if (focus) conditions.push(eq(enquiries.focus, focus));
    if (status) conditions.push(eq(enquiries.status, status));
    if (q) {
      const pattern = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
      const match = or(
        ilike(enquiries.name, pattern),
        ilike(enquiries.email, pattern),
        ilike(enquiries.organisation, pattern),
        ilike(enquiries.message, pattern),
      );
      if (match) conditions.push(match);
    }
    const where = conditions.length ? and(...conditions) : undefined;
    const [rows, [{ total }]] = await Promise.all([
      db
        .select()
        .from(enquiries)
        .where(where)
        .orderBy(desc(enquiries.receivedAt))
        .limit(PAGE_LIMIT),
      db.select({ total: count() }).from(enquiries).where(where),
    ]);
    filteredEnquiryCount = total;
    enquiryRows = rows.map((row) => ({
      id: row.id,
      receivedAt: row.receivedAt.toISOString(),
      name: row.name,
      email: row.email,
      organisation: row.organisation,
      focus: row.focus,
      message: row.message,
      status: row.status,
      notes: row.notes,
    }));
  } else if (activeTab === "appointments") {
    const rows = await db
      .select()
      .from(appointments)
      .orderBy(desc(appointments.createdAt))
      .limit(PAGE_LIMIT);
    appointmentRows = rows.map((row) => ({
      id: row.id,
      createdAt: row.createdAt.toISOString(),
      name: row.name,
      email: row.email,
      phone: row.phone,
      organisation: row.organisation,
      division: row.division,
      consultationType: row.consultationType,
      preferredDate: row.preferredDate,
      preferredSlot: row.preferredSlot,
      timezone: row.timezone,
      format: row.format,
      notes: row.notes,
      status: row.status,
    }));
  } else if (activeTab === "cms") {
    const stored = await db.select().from(cmsBlocks);
    const storedMap = new Map(stored.map((item) => [item.key, item]));
    adminCmsBlocks = defaultCmsDefinitions.map((def) => {
      const found = storedMap.get(def.key);
      return {
        key: def.key,
        section: def.section,
        label: def.label,
        defaultValue: def.defaultValue,
        currentValue: found?.content || def.defaultValue,
        isCustomized: Boolean(found),
        updatedAt: found?.updatedAt.toISOString(),
        updatedBy: found?.updatedBy,
      };
    });
  } else if (activeTab === "marketplace") {
    const [listings, requests] = await Promise.all([
      getAllMarketplaceListingsAdmin(),
      db
        .select()
        .from(marketplaceRequests)
        .orderBy(desc(marketplaceRequests.createdAt))
        .limit(PAGE_LIMIT),
    ]);
    adminListings = listings;
    adminRequests = requests.map((req) => ({
      id: req.id,
      createdAt: req.createdAt.toISOString(),
      listingId: req.listingId,
      listingTitle: req.listingTitle,
      requestType: req.requestType,
      name: req.name,
      email: req.email,
      organisation: req.organisation,
      ndaAccepted: req.ndaAccepted,
      notes: req.notes,
      status: req.status,
    }));
  }

  const filtered = Boolean(q || focus || status);

  return (
    <>
      <header className="admin-bar">
        <Link href="/" className="admin-brand" aria-label="Shisanya Global Solutions home">
          <img src="/assets/SGS-symbol.svg" alt="" width={32} height={32} />
          <span>SGS Operations Console</span>
        </Link>
        <div className="admin-bar-user">
          <span className="admin-bar-email">{state.email}</span>
          <SignOutButton />
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-kpi-grid" aria-label="Platform metrics">
          <Link href="/admin?tab=crm" className="admin-kpi-card">
            <span>CRM Leads</span>
            <strong>{totalEnquiries}</strong>
          </Link>
          <Link href="/admin?tab=appointments" className="admin-kpi-card">
            <span>Consultations</span>
            <strong>{totalAppointments}</strong>
          </Link>
          <Link href="/admin?tab=marketplace" className="admin-kpi-card">
            <span>Buyer NDA Requests</span>
            <strong>{totalRequests}</strong>
          </Link>
          <Link href="/admin?tab=cms" className="admin-kpi-card">
            <span>Customised CMS Blocks</span>
            <strong>
              {totalCms} / {defaultCmsDefinitions.length}
            </strong>
          </Link>
        </div>

        <div className={emailStatus.configured ? "admin-email-banner is-active" : "admin-email-banner"}>
          <div>
            <strong>
              {emailStatus.configured
                ? `Email notifications active (${emailStatus.provider === "smtp" ? "Gmail / SMTP" : "Resend API"})`
                : "Email notifications not yet connected"}
            </strong>
            <p>
              {emailStatus.configured ? (
                <>
                  Both the visitor and <code>{emailStatus.recipients.join(", ")}</code> receive
                  automatic emails (plus <code>.ics</code> calendar invites on bookings) for every
                  submission.
                </>
              ) : (
                <>
                  Add <code>SMTP_USER=info.sgsconsult@gmail.com</code> + <code>SMTP_PASS</code>{" "}
                  (Google App Password) — or <code>RESEND_API_KEY</code> — in Vercel Environment
                  Variables and redeploy to email both clients and your team automatically.
                </>
              )}
            </p>
          </div>
          <EmailTestButton emailConfigured={emailStatus.configured} />
        </div>

        <nav className="admin-tabs" aria-label="Admin sections">
          <Link
            href="/admin?tab=crm"
            className={activeTab === "crm" ? "admin-tab is-active" : "admin-tab"}
          >
            CRM Leads ({totalEnquiries})
          </Link>
          <Link
            href="/admin?tab=appointments"
            className={activeTab === "appointments" ? "admin-tab is-active" : "admin-tab"}
          >
            Consultations ({totalAppointments})
          </Link>
          <Link
            href="/admin?tab=cms"
            className={activeTab === "cms" ? "admin-tab is-active" : "admin-tab"}
          >
            Content (CMS)
          </Link>
          <Link
            href="/admin?tab=marketplace"
            className={activeTab === "marketplace" ? "admin-tab is-active" : "admin-tab"}
          >
            Opportunity Exchange ({totalRequests})
          </Link>
        </nav>

        {activeTab === "crm" && (
          <>
            <div className="admin-heading-row">
              <div className="admin-heading">
                <h1>CRM Lead Pipeline</h1>
                <p className="admin-muted" aria-live="polite">
                  {filteredEnquiryCount === 0
                    ? filtered
                      ? "No enquiries match these filters."
                      : "No enquiries yet. New messages from the contact form will appear here."
                    : `${filteredEnquiryCount} ${filteredEnquiryCount === 1 ? "enquiry" : "enquiries"}${filtered ? " match" : ""}${
                        filteredEnquiryCount > PAGE_LIMIT
                          ? `, showing the latest ${PAGE_LIMIT}`
                          : ""
                      }`}
                  {" · "}
                  {webhookConfigured
                    ? "Outbound CRM webhook active"
                    : "CSV export ready (set CRM_WEBHOOK_URL for live CRM sync)"}
                </p>
              </div>
              <a href="/api/admin/export?type=enquiries" className="admin-button admin-button-secondary">
                Export CSV
              </a>
            </div>
            <EnquiryFilters q={q} focus={focus} status={status} focusOptions={focusOptions} />
            <EnquiryList rows={enquiryRows} />
          </>
        )}

        {activeTab === "appointments" && (
          <>
            <div className="admin-heading-row">
              <div className="admin-heading">
                <h1>Consultation Bookings</h1>
                <p className="admin-muted">
                  Manage scheduled discovery calls, Venture Studio reviews and Opportunity Exchange
                  buyer briefings. Marking a booking as Confirmed emails a confirmed calendar invite
                  to both parties.
                </p>
              </div>
              <a href="/api/admin/export?type=appointments" className="admin-button admin-button-secondary">
                Export CSV
              </a>
            </div>
            <AppointmentsPanel rows={appointmentRows} />
          </>
        )}

        {activeTab === "cms" && (
          <>
            <div className="admin-heading">
              <h1>Content Management (CMS)</h1>
              <p className="admin-muted">
                Edit live copy across the homepage and division service pages. Saving immediately
                revalidates the public site.
              </p>
            </div>
            <CmsPanel blocks={adminCmsBlocks} />
          </>
        )}

        {activeTab === "marketplace" && (
          <>
            <div className="admin-heading">
              <h1>Opportunity Exchange Management</h1>
              <p className="admin-muted">
                Verify prospective buyers, track NDA execution and publish or update live concept
                blueprints on <code>/exchange</code>.
              </p>
            </div>
            <MarketplacePanel
              initialListings={adminListings.map((item) => ({
                ...item,
                deliverables: [...item.deliverables],
              }))}
              requests={adminRequests}
            />
          </>
        )}
      </main>
    </>
  );
}
