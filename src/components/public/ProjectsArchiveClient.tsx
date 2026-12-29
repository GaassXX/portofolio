"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { StaggerReveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localizeProject } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types/database";
import { ProjectCard } from "./ProjectCard";

type StatusFilter = "all" | ProjectStatus;

export function ProjectsArchiveClient({ projects }: { projects: Project[] }) {
  const { locale, t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");

  const statusFilters: Array<{
    key: StatusFilter;
    label: string;
    dotClass?: string;
  }> = [
    { key: "all", label: t.projects.filterAll },
    {
      key: "planning",
      label: t.projects.status.planning,
      dotClass: "bg-[#6B8F7E]",
    },
    {
      key: "in_progress",
      label: t.projects.status.in_progress,
      dotClass: "bg-lime-400",
    },
    {
      key: "completed",
      label: t.projects.status.completed,
      dotClass: "bg-[#4ADE80]",
    },
  ];

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((rawProject) => {
      const project = localizeProject(rawProject, locale);
      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;
      if (!matchesStatus) return false;
      if (!normalizedQuery) return true;

      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        rawProject.title.toLowerCase().includes(normalizedQuery) ||
        project.tech_stack.some((tech) =>
          tech.toLowerCase().includes(normalizedQuery)
        )
      );
    });
  }, [locale, projects, query, statusFilter]);

  const counts = useMemo(
    () => ({
      all: projects.length,
      planning: projects.filter((p) => p.status === "planning").length,
      in_progress: projects.filter((p) => p.status === "in_progress").length,
      completed: projects.filter((p) => p.status === "completed").length,
    }),
    [projects]
  );

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {statusFilters.map((filter) => {
            const active = statusFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setStatusFilter(filter.key)}
                className={cn(
                  "inline-flex touch-manipulation items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-transform duration-150 active:scale-[0.96]",
                  active
                    ? "border-[#10B981] bg-[#10B981] text-[#051B11]"
                    : "border-emerald-500/20 bg-[#0C2117]/85 text-[#A7C4B5] hover:border-emerald-400/50 hover:text-white"
                )}
              >
                {filter.dotClass && (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active ? "bg-[#051B11]" : filter.dotClass
                    )}
                  />
                )}
                <span>{filter.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    active ? "text-[#051B11]/80" : "text-[#6B8F7E]"
                  )}
                >
                  {String(counts[filter.key]).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B8F7E]"
            strokeWidth={1.75}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchAriaLabel}
            className="w-full rounded-full border border-emerald-500/20 bg-[#0C2117]/90 py-2.5 pl-11 pr-10 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label={t.projects.clearSearch}
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B8F7E] hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between text-xs font-medium text-[#6B8F7E]">
        <span>
          {t.projects.showing} {String(filtered.length).padStart(2, "0")}{" "}
          {t.projects.of} {String(projects.length).padStart(2, "0")}{" "}
          {t.projects.projectsWord}
        </span>
        {query && (
          <span className="text-[#A7C4B5]">
            {t.projects.filterPrefix} &ldquo;{query}&rdquo;
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="moss-card rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-[#F4FBF7]">
            {t.projects.emptyTitle}
          </p>
          <p className="mt-1.5 text-sm text-[#A7C4B5]">
            {t.projects.emptyDescription}
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setQuery("");
            }}
            className="mt-5 touch-manipulation rounded-full bg-[#10B981] px-5 py-2 text-xs font-semibold text-[#051B11] transition-transform duration-150 hover:bg-[#34D399] active:scale-[0.96]"
          >
            {t.projects.resetFilters}
          </button>
        </div>
      ) : (
        <StaggerReveal
          key={statusFilter}
          stagger={0.07}
          y={20}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project, index) => (
            <div key={project.id} className="stagger-item h-full">
              <ProjectCard
                project={project}
                index={index}
                total={filtered.length}
              />
            </div>
          ))}
        </StaggerReveal>
      )}
    </div>
  );
}
