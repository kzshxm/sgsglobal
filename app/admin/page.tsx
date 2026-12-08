import Link from "next/link";
import { redirect } from "next/navigation";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "../../lib/db";
import { enquiries } from "../../lib/db/schema";
import { focusOptions } from "../../lib/services";
import { getAdminState } from "../../lib/admin-session";
import { SignOutButton } from "../../components/admin/sign-out-button";
import { EnquiryFilters } from "../../components/admin/enquiry-filters";
import { EnquiryList } from "../../components/admin/enquiry-list";

export const dynamic = "force-dynamic";

const PAGE_LIMIT = 200;

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; focus?: string | string[] }>;
}) {
  const state = await getAdminState();
  if (state.status === "signed-out") redirect("/admin/sign-in");
  if (state.status === "forbidden") {
    return (
      <main className="admin-auth">
        <div className="admin-auth-card">
          <h1>No access</h1>
          <p className="admin-muted">
            {state.email} isn&apos;t authorised to view enquiries. Sign out and use an authorised account.
          </p>
          <SignOutButton className="admin-button" />
        </div>
      </main>
    );
  }

  const params = await searchParams;
  const q = (typeof params.q === "string" ? params.q : "").trim().slice(0, 100);
  const focusParam = typeof params.focus === "string" ? params.focus : "";
  const focus = focusOptions.includes(focusParam) ? focusParam : "";

  const conditions: SQL[] = [];
  if (focus) conditions.push(eq(enquiries.focus, focus));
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
    db.select().from(enquiries).where(where).orderBy(desc(enquiries.receivedAt)).limit(PAGE_LIMIT),
    db.select({ total: count() }).from(enquiries).where(where),
  ]);

  const filtered = Boolean(q || focus);

  return (
    <>
      <header className="admin-bar">
        <Link href="/" className="admin-brand" aria-label="Shisanya Global Solutions home">
          <img src="/assets/SGS-symbol.svg" alt="" width={32} height={32} />
          <span>SGS Admin</span>
        </Link>
        <div className="admin-bar-user">
          <span className="admin-bar-email">{state.email}</span>
          <SignOutButton />
        </div>
      </header>
      <main className="admin-main">
        <div className="admin-heading">
          <h1>Enquiries</h1>
          <p className="admin-muted" aria-live="polite">
            {total === 0
              ? filtered
                ? "No enquiries match these filters."
                : "No enquiries yet. New messages from the contact form will appear here."
              : `${total} ${total === 1 ? "enquiry" : "enquiries"}${filtered ? " match" : ""}${
                  total > PAGE_LIMIT ? `, showing the latest ${PAGE_LIMIT}` : ""
                }`}
          </p>
        </div>
        <EnquiryFilters q={q} focus={focus} focusOptions={focusOptions} />
        <EnquiryList rows={rows} />
      </main>
    </>
  );
}
