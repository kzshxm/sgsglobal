"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";

export function SignOutButton({ className = "admin-ghost" }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        await authClient.signOut();
        router.push("/admin/sign-in");
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
