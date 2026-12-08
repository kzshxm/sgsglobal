import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminAuthForm } from "../../../components/admin/auth-form";
import { AdminSetupNotice } from "../../../components/admin/setup-notice";
import { getAdminState } from "../../../lib/admin-session";

export const dynamic = "force-dynamic";

export default async function AdminSignInPage() {
  const state = await getAdminState();
  if (state.status === "admin") redirect("/admin");
  if (state.status === "unconfigured") {
    return <AdminSetupNotice config={state.config} />;
  }
  if (state.status === "db-error") {
    return <AdminSetupNotice config={state.config} dbError={state.message} />;
  }

  return (
    <main className="admin-auth">
      <div className="admin-auth-card">
        <Link href="/" className="admin-brand" aria-label="Shisanya Global Solutions home">
          <img src="/assets/SGS-symbol.svg" alt="" width={36} height={36} />
          <span>SGS Operations Console</span>
        </Link>
        <h1>Admin Sign In</h1>
        <p className="admin-muted">
          Sign in with an authorised email to manage CRM leads, consultation bookings, CMS copy and
          Opportunity Exchange listings.
        </p>
        <AdminAuthForm />
      </div>
    </main>
  );
}
