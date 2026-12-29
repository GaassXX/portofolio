"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  computeLocalSessionToken,
  getLocalAdminPassword,
  isLocalAdminAllowed,
  LOCAL_ADMIN_COOKIE,
} from "@/lib/admin-guard";
import type { ActionResult } from "@/types/database";

export async function signInAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (!isLocalAdminAllowed()) {
    return {
      success: false,
      message: "Admin CMS dinonaktifkan di lingkungan produksi.",
    };
  }

  const nextPath = String(formData.get("next") ?? "/admin");
  const safeNext = nextPath.startsWith("/admin") ? nextPath : "/admin";
  const requiredPassword = getLocalAdminPassword();

  // If no LOCAL_ADMIN_PASSWORD is set in .env.local, allow direct entry
  if (!requiredPassword) {
    redirect(safeNext);
  }

  const password = String(formData.get("password") ?? "");
  if (!password) {
    return {
      success: false,
      message: "Kata sandi admin lokal wajib diisi.",
    };
  }

  if (password !== requiredPassword) {
    return {
      success: false,
      message: "Kata sandi lokal salah. Periksa LOCAL_ADMIN_PASSWORD di .env.local.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(LOCAL_ADMIN_COOKIE, computeLocalSessionToken(requiredPassword), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  revalidatePath("/", "layout");
  redirect(safeNext);
}

export async function signOutAction(): Promise<void> {
  if (!isLocalAdminAllowed()) {
    redirect("/");
  }
  const cookieStore = await cookies();
  cookieStore.delete(LOCAL_ADMIN_COOKIE);
  revalidatePath("/", "layout");
  redirect(getLocalAdminPassword() ? "/login" : "/");
}
