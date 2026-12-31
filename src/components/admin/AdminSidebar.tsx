"use client";

import {
  ArrowUpRight,
  Award,
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOutAction } from "@/actions/auth";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profile & Skills", icon: User },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/certificates", label: "Certificates", icon: Award },
  { href: "/admin/experiences", label: "Experiences", icon: Briefcase },
  { href: "/admin/messages", label: "Messages", icon: Mail },
];

export function AdminSidebar({
  userEmail,
  unreadCount,
}: {
  userEmail: string;
  unreadCount: number;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarBody = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand Header */}
        <div className="border-b border-white/10 px-5 py-5">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-base font-extrabold tracking-tight text-white">
              R<span className="text-[#2563EB]">B</span>
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                PORTFOLIO CMS
              </p>
              <p className="font-mono text-[10px] text-[#64748B]">
                v2.0 // Midnight
              </p>
            </div>
          </Link>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1222] px-3 py-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate font-mono text-[11px] text-[#94A3B8]">
              {userEmail}
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin Navigation" className="space-y-1.5 p-3.5">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            const showUnread = item.href === "/admin/messages" && unreadCount > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "border-blue-500/30 bg-blue-600/15 text-blue-400"
                    : "border-transparent text-[#94A3B8] hover:bg-white/[0.04] hover:text-white"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      active ? "text-blue-400" : "text-[#64748B]"
                    )}
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </span>

                {showUnread && (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Actions — generous pb-14 so it never overlaps Next.js dev indicator */}
      <div className="space-y-2 border-t border-white/10 px-3.5 pt-4 pb-14 lg:pb-12">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1222] px-3.5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-blue-500/40 hover:bg-blue-600/10"
        >
          <span>View Live Site</span>
          <ArrowUpRight className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
        </a>

        <form action={signOutAction}>
          <button
            type="submit"
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-transparent px-3.5 py-2.5 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-red-500/35 hover:bg-red-500/10 hover:text-red-300"
          >
            <span>Sign Out</span>
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sticky Bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-[#080E1E]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15 text-sm font-extrabold text-white">
            R<span className="text-[#2563EB]">B</span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            PORTFOLIO CMS
          </span>
        </Link>

        <button
          type="button"
          aria-label="Toggle admin navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0B1222] text-white"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#060B19]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 border-r border-white/10 bg-[#080E1E]">
            {sidebarBody}
          </aside>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080E1E] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarBody}</div>
      </aside>
    </>
  );
}
