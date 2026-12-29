"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProgressBarFill } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ProjectMockupPreview } from "@/components/public/ProjectMockupPreview";
import { SkillIcon } from "@/components/public/SkillIcon";
import { localizeProject } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/database";

const STATUS_STYLE: Record<Project["status"], { pill: string; dot: string }> = {
  completed: {
    pill: "border-emerald-400/30 bg-emerald-500/15 text-[#4ADE80]",
    dot: "bg-[#4ADE80]",
  },
  in_progress: {
    pill: "border-lime-400/35 bg-lime-500/15 text-lime-300",
    dot: "bg-lime-400",
  },
  planning: {
    pill: "border-emerald-500/20 bg-white/[0.04] text-[#A7C4B5]",
    dot: "bg-[#6B8F7E]",
  },
};

function getProjectCategoryLabel(project: Project, isId: boolean): string {
  const stack = project.tech_stack.map((s) => s.toLowerCase());
  if (stack.includes("flutter")) {
    return isId ? "Aplikasi Mobile & API" : "Mobile & API";
  }
  if (project.slug.includes("rsa")) {
    return isId ? "Keamanan & Web" : "Security & Web";
  }
  if (stack.includes("java")) {
    return isId ? "Aplikasi Desktop" : "Desktop Application";
  }
  return isId ? "Aplikasi Web" : "Web Application";
}

export function ProjectCard({
  project: rawProject,
}: {
  project: Project;
  index?: number;
  total?: number;
}) {
  const { locale, t } = useLanguage();
  const project = localizeProject(rawProject, locale);
  const style = STATUS_STYLE[project.status];
  const statusLabel = t.projects.status[project.status];
  const categoryLabel = getProjectCategoryLabel(project, locale === "id");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="moss-card group flex h-full w-full min-w-0 touch-manipulation flex-col overflow-hidden rounded-2xl transition-transform duration-150 active:scale-[0.96]"
    >
      {/* Top 16:9 Visual UI Mockup or Uploaded Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-emerald-500/15 bg-[#0A1E15]">
        {project.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <ProjectMockupPreview project={project} />
          </div>
        )}

        {project.is_final_project && (
          <div className="absolute right-3 top-3 z-20">
            <span className="rounded-full border border-emerald-300/40 bg-[#10B981]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#051B11] backdrop-blur-md">
              {t.projects.finalProject}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
        <div className="min-w-0">
          {/* Status Badge + Category Row */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                style.pill
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
              <span>{statusLabel}</span>
            </span>
            <span className="text-xs font-medium text-[#6B8F7E]">
              {categoryLabel}
            </span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <h3 className="min-w-0 break-words text-lg font-bold tracking-tight text-[#F4FBF7] transition-colors group-hover:text-[#4ADE80]">
              {project.title}
            </h3>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-[#6B8F7E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
              strokeWidth={1.75}
            />
          </div>

          <p className="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-[#A7C4B5]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 min-w-0 space-y-4 border-t border-emerald-500/15 pt-4">
          {/* Glowing Emerald Progress Bar */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-[#6B8F7E]">
                {t.projects.progress}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#4ADE80]">
                {project.progress}%
              </span>
            </div>
            <ProgressBarFill percentage={project.progress} />
          </div>

          {/* Tech Stack Tags with Colored Devicons */}
          {project.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tech_stack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-2.5 py-1 text-[11px] font-medium text-[#D1FAE5]"
                >
                  <SkillIcon name={tech} className="h-3.5 w-3.5" />
                  <span>{tech}</span>
                </span>
              ))}
              {project.tech_stack.length > 5 && (
                <span className="inline-flex items-center rounded-full border border-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-[#6B8F7E]">
                  +{project.tech_stack.length - 5}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
