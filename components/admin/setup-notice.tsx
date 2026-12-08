import Link from "next/link";
import type { AuthConfigStatus } from "../../lib/auth";

export function AdminSetupNotice({
  config,
  dbError,
}: {
  config: AuthConfigStatus;
  dbError?: string;
}) {
  const checks = [
    {
      name: "DATABASE_URL",
      ok: config.hasDatabase,
      detail: "PostgreSQL connection string (e.g. Neon or Vercel Postgres) for leads, bookings, CMS & marketplace.",
    },
    {
      name: "BETTER_AUTH_SECRET",
      ok: config.hasSecret,
      detail: "Random 32+ character secret used to sign admin login sessions.",
    },
    {
      name: "ADMIN_EMAILS",
      ok: config.hasAdminEmails,
      detail: "Comma-separated list of authorized SGS admin email addresses allowed to register and sign in.",
    },
  ];

  return (
    <main className="admin-auth">
      <div className="admin-auth-card admin-setup-card">
        <Link href="/" className="admin-brand" aria-label="Shisanya Global Solutions home">
          <img src="/assets/SGS-symbol.svg" alt="" width={36} height={36} />
          <span>SGS Operations Console</span>
        </Link>

        <h1>{dbError ? "Database connection needed" : "Finish Admin Portal Setup"}</h1>
        <p className="admin-muted">
          {dbError
            ? "The Admin Console could not reach PostgreSQL. Confirm your DATABASE_URL connection string in Vercel and redeploy."
            : "Connect a PostgreSQL database and set the three required environment variables in Vercel to activate the CRM, Consultation Bookings, CMS and Opportunity Exchange console."}
        </p>

        <ul className="admin-setup-list">
          {checks.map((item) => (
            <li key={item.name} className={item.ok ? "is-ok" : "is-missing"}>
              <div className="admin-setup-row">
                <code>{item.name}</code>
                <span className={item.ok ? "admin-status admin-status-confirmed" : "admin-status admin-status-contacted"}>
                  {item.ok ? "Configured" : "Missing"}
                </span>
              </div>
              <p className="admin-muted">{item.detail}</p>
            </li>
          ))}
        </ul>

        {dbError && (
          <p className="admin-error" role="alert">
            Connection detail: {dbError}
          </p>
        )}

        <ol className="admin-setup-steps">
          <li>
            In <strong>Vercel → Storage</strong>, create or connect a <strong>Neon / Postgres</strong> database (this sets <code>DATABASE_URL</code> automatically).
          </li>
          <li>
            In <strong>Vercel → Settings → Environment Variables</strong>, add{" "}
            <code>BETTER_AUTH_SECRET</code> and <code>ADMIN_EMAILS</code> (your email address).
          </li>
          <li>
            Trigger a <strong>Redeploy</strong>, then visit <code>/admin/sign-in</code> and click{" "}
            <em>First time? Create your admin account</em>. All CRM, booking, CMS, marketplace and
            auth tables are created automatically on first load.
          </li>
        </ol>

        <div className="admin-item-actions">
          <Link href="/" className="admin-button">
            Return to SGS website
          </Link>
        </div>
      </div>
    </main>
  );
}
