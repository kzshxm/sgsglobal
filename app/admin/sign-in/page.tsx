import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminState } from "../../../lib/admin-session";
import { AdminAuthForm } from "../../../components/admin/auth-form";

export const dynamic = "force-dynamic";

export default async function AdminSignInPage() {
  const state = await getAdminState();
  if (state.status === "admin") redirect("/admin");

  return (
    <main className="admin-auth">
      <div className="admin-auth-card">
        <Link href="/" className="admin-brand" aria-label="Shisanya Global Solutions home">
          <img src="/assets/SGS-symbol.svg" alt="" width={36} height={36} />
          <span>SGS Admin</span>
        </Link>
        <h1>Enquiries</h1>
        <p className="admin-muted">Sign in with an authorised email to review enquiries sent through the site.</p>
        <AdminAuthForm />
      </div>
    </main>
  );
}
