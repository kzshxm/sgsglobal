const BUILTIN_ADMIN_EMAILS = ["info.sgsconsult@gmail.com"] as const;

export function getAuthorizedAdminEmails(): string[] {
  const fromEnv = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set([...BUILTIN_ADMIN_EMAILS, ...fromEnv]));
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return getAuthorizedAdminEmails().includes(normalized);
}
