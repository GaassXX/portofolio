"use client";

import { ArrowUpRight, ChevronRight, FolderPlus, UserCog } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTE_META: Record<
  string,
  {
    label: string;
    actionLabel: string;
    actionHref: string;
    external?: boolean;
  }
> = {
  "/admin": {
    label: "Overview",
    actionLabel: "Manage Projects",
    actionHref: "/admin/projects",
  },
  "/admin/profile": {
    label: "Profile & Skills",
    actionLabel: "Preview Public Site",
    actionHref: "/",
    external: true,
  },
  "/admin/projects": {
    label: "Projects",
    actionLabel: "Preview Archive",
    actionHref: "/projects",
    external: true,
  },
  "/admin/certificates": {
    label: "Certificates",
    actionLabel: "Preview Portfolio",
    actionHref: "/#portfolio",
    external: true,
  },
  "/admin/experiences": {
    label: "Experiences",
    actionLabel: "Preview Timeline",
    actionHref: "/experience",
    external: true,
  },
  "/admin/messages": {
    label: "Messages",
    actionLabel: "Edit Profile",
    actionHref: "/admin/profile",
  },
};

export function AdminTopBar() {
  const pathname = usePathname();
  const meta = ROUTE_META[pathname] ?? ROUTE_META["/admin"];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060B19]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Left Breadcrumb */}
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/admin"
            className="font-mono uppercase tracking-wider text-[#64748B] transition-colors hover:text-white"
          >
            Admin
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.75} />
          <span className="font-semibold text-white">{meta.label}</span>
        </div>

        {/* Right Contextual Quick Action */}
        <div className="flex items-center gap-2.5">
          {meta.external ? (
            <a
              href={meta.actionHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B1222] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-blue-500/40 hover:bg-blue-600/15"
            >
              <span>{meta.actionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" strokeWidth={1.75} />
            </a>
          ) : (
            <Link
              href={meta.actionHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              {meta.actionHref === "/admin/projects" ? (
                <FolderPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
              ) : (
                <UserCog className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{meta.actionLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
