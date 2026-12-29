"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  FileText,
  Layers,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { deleteProjectAction } from "@/actions/projects";
import { cn, PROJECT_STATUS_META } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types/database";
import { ProjectFormModal } from "./ProjectFormModal";

type StatusFilter = "all" | ProjectStatus;

const STATUS_BADGE: Record<ProjectStatus, string> = {
  completed: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  in_progress: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  planning: "border-amber-500/20 bg-amber-500/10 text-amber-400",
};

const FILTERS: Array<{ key: StatusFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "in_progress", label: "In Progress" },
  { key: "planning", label: "Planning" },
];

export function ProjectsManager({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.tech_stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, query, statusFilter]);

  const openCreate = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  const handleSaved = (saved: Project) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      if (exists) {
        return prev.map((p) => (p.id === saved.id ? saved : p));
      }
      return [saved, ...prev];
    });
    setModalOpen(false);
    setEditingProject(null);
    setFeedback(`Saved "${saved.title}" and revalidated public pages.`);
  };

  const handleDelete = (project: Project) => {
    const confirmed = window.confirm(
      `Delete project "${project.title}" permanently?`
    );
    if (!confirmed) return;

    setDeletingId(project.id);
    setFeedback(null);
    startTransition(async () => {
      const res = await deleteProjectAction(project.id);
      if (res.success) {
        setProjects((prev) => prev.filter((item) => item.id !== project.id));
      }
      setFeedback(res.message);
      setDeletingId(null);
    });
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Search + Status Filter + New Project Button */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B1222] p-4 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, slug, stack..."
              className="w-full rounded-xl border border-white/10 bg-[#060B19] py-2 pl-10 pr-8 text-xs text-white placeholder:text-[#64748B] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => {
              const active = statusFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setStatusFilter(f.key)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "border-blue-500/40 bg-blue-600/20 text-blue-300"
                      : "border-white/10 bg-[#060B19] text-[#94A3B8] hover:border-white/20 hover:text-white"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>New Project</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-emerald-300/70 hover:text-emerald-200"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Projects Table */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-12 text-center">
          <p className="text-sm font-semibold text-white">No projects found</p>
          <p className="mt-1 text-xs text-[#64748B]">
            {projects.length === 0
              ? 'Click "+ New Project" to add your first case study.'
              : "Try adjusting your search or status filter."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B1222]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#0E172A]/60 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                <th className="px-5 py-3.5 font-semibold">Project</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Progress</th>
                <th className="px-5 py-3.5 font-semibold">Badges</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((project) => {
                const statusMeta = PROJECT_STATUS_META[project.status];
                const isDeleting = isPending && deletingId === project.id;

                return (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-[#0E172A]/60"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#060B19]">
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
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">
                            {project.title}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-[#64748B]">
                            /projects/{project.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                          STATUS_BADGE[project.status]
                        )}
                      >
                        {statusMeta.label}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex w-32 items-center gap-2.5">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                          {project.progress}%
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.is_featured && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-blue-300">
                            <Star className="h-2.5 w-2.5" strokeWidth={2} />
                            Featured
                          </span>
                        )}
                        {project.is_final_project && (
                          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                            Final
                          </span>
                        )}
                        {project.document_url && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#060B19] px-2.5 py-0.5 text-[10px] font-medium text-[#94A3B8]">
                            <FileText className="h-2.5 w-2.5" strokeWidth={1.75} />
                            PDF
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/projects/${project.slug}`}
                          target="_blank"
                          aria-label={`View ${project.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                        <button
                          type="button"
                          aria-label={`Edit ${project.title}`}
                          onClick={() => openEdit(project)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-blue-400"
                        >
                          <Edit3 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          aria-label={`Delete ${project.title}`}
                          onClick={() => handleDelete(project)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-red-400 transition-colors hover:border-red-500/40 hover:bg-red-500/10 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              strokeWidth={1.75}
                            />
                          ) : (
                            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <ProjectFormModal
          project={editingProject}
          onClose={() => {
            setModalOpen(false);
            setEditingProject(null);
          }}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
