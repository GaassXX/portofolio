import crypto from "node:crypto";
import { cookies } from "next/headers";

export const LOCAL_ADMIN_COOKIE = "local_admin_session";

/**
 * Local CMS admin is strictly allowed ONLY in local development (or explicit ENABLE_LOCAL_ADMIN=true)
 * and is ALWAYS blocked on Vercel (process.env.VERCEL === '1').
 */
export function isLocalAdminAllowed(): boolean {
  if (process.env.VERCEL === "1") return false;
  return (
    process.env.NODE_ENV === "development" ||
    process.env.ENABLE_LOCAL_ADMIN === "true"
  );
}

export function getLocalAdminPassword(): string | null {
  const pw = process.env.LOCAL_ADMIN_PASSWORD?.trim();
  return pw && pw.length > 0 ? pw : null;
}

export function computeLocalSessionToken(password: string): string {
  return crypto
    .createHash("sha256")
    .update(`portfolio-local-cms::${password}`)
    .digest("hex");
}

export function verifyLocalAdminCookieValue(cookieValue?: string): boolean {
  if (!isLocalAdminAllowed()) return false;
  const requiredPassword = getLocalAdminPassword();
  if (!requiredPassword) return true;
  if (!cookieValue) return false;
  return cookieValue === computeLocalSessionToken(requiredPassword);
}

export async function isLocalAdminAuthorized(): Promise<boolean> {
  if (!isLocalAdminAllowed()) return false;
  const requiredPassword = getLocalAdminPassword();
  if (!requiredPassword) return true;

  const cookieStore = await cookies();
  const token = cookieStore.get(LOCAL_ADMIN_COOKIE)?.value;
  return verifyLocalAdminCookieValue(token);
}
