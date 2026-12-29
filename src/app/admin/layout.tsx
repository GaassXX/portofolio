import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { getAdminUnreadCount, requireAdminUser } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: {
    default: "Admin Workspace",
    template: "%s — Admin CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

async function AuthenticatedAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requireAdminUser();
  const unreadCount = await getAdminUnreadCount();

  return (
    <div className="admin-navy-bg flex min-h-screen flex-col text-[#F8FAFC] lg:flex-row">
      <AdminSidebar userEmail={user.email} unreadCount={unreadCount} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopBar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="admin-navy-bg flex min-h-screen items-center justify-center font-mono text-xs text-[#64748B]">
          Loading Local Admin Workspace...
        </div>
      }
    >
      <AuthenticatedAdminShell>{children}</AuthenticatedAdminShell>
    </Suspense>
  );
}
