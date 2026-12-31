import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Layers,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getAdminDashboardData } from "@/lib/data/admin";
import { cn, formatDateTime, PROJECT_STATUS_META } from "@/lib/utils";
import type { ProjectStatus } from "@/types/database";

const STATUS_BADGE: Record<ProjectStatus, string> = {
  completed: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  in_progress: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  planning: "border-amber-500/20 bg-amber-500/10 text-amber-400",
};

async function DashboardContent() {
  const { metrics, recentMessages, recentProjects } =
    await getAdminDashboardData();

  const cards = [
    {
      label: "Total Projects",
      value: metrics.totalProjects,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Certificates",
      value: metrics.totalCertificates,
      href: "/admin/certificates",
      icon: Award,
    },
    {
      label: "Completed Projects",
      value: metrics.completedProjects,
      href: "/admin/projects",
      icon: CheckCircle2,
    },
    {
      label: "Experiences",
      value: metrics.totalExperiences,
      href: "/admin/experiences",
      icon: Briefcase,
    },
    {
      label: "Unread Messages",
      value: metrics.unreadMessages,
      href: "/admin/messages",
      icon: Mail,
      highlight: metrics.unreadMessages > 0,
    },
  ];

  return (
    <>
      {/* 5 Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="admin-card group flex flex-col justify-between rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                  strokeWidth={1.75}
                />
              </div>

              <div className="mt-5">
                <p className="font-mono text-3xl font-bold tabular-nums text-white">
                  {String(card.value).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs font-medium text-[#94A3B8]">
                  {card.label}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 2 Side-by-Side Activity Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Messages */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Inbox Feed
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Recent Messages
              </h2>
            </div>
            <Link
              href="/admin/messages"
              className="rounded-lg border border-white/10 bg-[#0E172A] px-3 py-1.5 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white"
            >
              View All
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B]">
              No incoming contact messages yet.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href="/admin/messages"
                  className="flex items-start justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#0E172A]/80"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#3B82F6]" />
                      )}
                      <p
                        className={cn(
                          "truncate text-sm",
                          msg.is_read
                            ? "font-medium text-[#94A3B8]"
                            : "font-semibold text-white"
                        )}
                      >
                        {msg.subject || "(No subject)"}
                      </p>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#94A3B8]">
                      {msg.name} &middot;{" "}
                      <span className="text-[#64748B]">{msg.email}</span>
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-[#64748B]">
                      {msg.message}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#64748B]">
                    {formatDateTime(msg.created_at)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Latest Projects */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1222] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Build Registry
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Latest Projects
              </h2>
            </div>
            <Link
              href="/admin/projects"
              className="rounded-lg border border-white/10 bg-[#0E172A] px-3 py-1.5 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white"
            >
              Manage
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B]">
              No projects published yet.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {recentProjects.map((project) => {
                const statusMeta = PROJECT_STATUS_META[project.status];
                return (
                  <div
                    key={project.id}
                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[#0E172A]/60"
                  >
                    {/* Mini Thumbnail */}
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#060B19]">
                      {project.thumbnail_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.thumbnail_url}
                          alt={project.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-blue-400/70">
                          <Layers className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-white">
                          {project.title}
                        </p>
                        <span
                          className={cn(
                            "shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                            STATUS_BADGE[project.status]
                          )}
                        >
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">
                          {project.progress}%
                        </span>
                      </div>
                    </div>

                    <Link
                      href="/admin/projects"
                      className="shrink-0 rounded-lg border border-white/10 bg-[#060B19] px-2.5 py-1.5 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white"
                    >
                      Edit
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Workspace Overview
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/projects"
            className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
          >
            + Add Project
          </Link>
          <Link
            href="/admin/profile"
            className="rounded-xl border border-white/10 bg-[#0B1222] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-blue-500/40"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl border border-white/10 bg-[#0B1222]"
              />
            ))}
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
