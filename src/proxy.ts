import { NextResponse, type NextRequest } from "next/server";
import {
  getLocalAdminPassword,
  isLocalAdminAllowed,
  LOCAL_ADMIN_COOKIE,
  verifyLocalAdminCookieValue,
} from "@/lib/admin-guard";

/**
 * Next.js 16 Proxy (replaces deprecated middleware.ts).
 * Blocks /admin, /login, and /api/upload with 404 on Vercel / production.
 * Allows direct local CMS access in development (with optional LOCAL_ADMIN_PASSWORD).
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isLocalAdminAllowed()) {
    if (pathname.startsWith("/api/upload")) {
      return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }
    return NextResponse.rewrite(new URL("/not-found", request.url), {
      status: 404,
    });
  }

  const requiredPassword = getLocalAdminPassword();

  // If no local password is set, /login redirects straight into /admin
  if (!requiredPassword) {
    if (pathname === "/login") {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  const cookieVal = request.cookies.get(LOCAL_ADMIN_COOKIE)?.value;
  const authed = verifyLocalAdminCookieValue(cookieVal);

  if (pathname.startsWith("/admin") && !authed) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith("/api/upload") && !authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (pathname === "/login" && authed) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login", "/api/upload"],
};
