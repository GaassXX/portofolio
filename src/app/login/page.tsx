import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import {
  getLocalAdminPassword,
  isLocalAdminAllowed,
} from "@/lib/admin-guard";

export const metadata: Metadata = {
  title: "Local Admin Login",
  description: "Unlock the local Portfolio CMS workspace.",
  robots: {
    index: false,
    follow: false,
  },
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  await connection();

  if (!isLocalAdminAllowed()) {
    notFound();
  }

  const params = await searchParams;
  const nextPath =
    typeof params.next === "string" && params.next.startsWith("/admin")
      ? params.next
      : "/admin";

  if (!getLocalAdminPassword()) {
    redirect(nextPath);
  }

  return <LoginForm nextPath={nextPath} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <main className="admin-navy-bg flex min-h-screen items-center justify-center px-6 py-12">
      <Suspense
        fallback={
          <div className="h-80 w-full max-w-md rounded-2xl border border-white/10 bg-[#0B1222]/90" />
        }
      >
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
