"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  FileText,
} from "lucide-react";
import Link from "next/link";
import {
  HeroMotionScope,
  ProgressBarFill,
  Reveal,
} from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  DiagramLightbox,
  type ArchitectureDiagramItem,
} from "@/components/public/DiagramLightbox";
import { ProjectMockupPreview } from "@/components/public/ProjectMockupPreview";
import { SkillIcon } from "@/components/public/SkillIcon";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import {
  formatLocalizedDate,
  localizeProject,
} from "@/lib/i18n/translations";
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

export function ProjectDetailClient({
  project: rawProject,
}: {
  project: Project;
}) {
  const { locale, t } = useLanguage();
  const project = localizeProject(rawProject, locale);
  const style = STATUS_STYLE[project.status];
  const statusLabel = t.projects.status[project.status];

  const rawDiagrams: Array<ArchitectureDiagramItem | null> = [
    project.flowchart_url
      ? {
          key: "flowchart",
          label: t.projects.diagramFlowchart,
          code: "FLOW",
          url: project.flowchart_url,
        }
      : null,
    project.erd_diagram_url
      ? {
          key: "erd",
          label: t.projects.diagramErd,
          code: "ERD",
          url: project.erd_diagram_url,
        }
      : null,
    project.use_case_url
      ? {
          key: "use-case",
          label: t.projects.diagramUseCase,
          code: "UML",
          url: project.use_case_url,
        }
      : null,
  ];
  const diagrams = rawDiagrams.filter(
    (item): item is ArchitectureDiagramItem => item !== null
  );

  return (
    <article className="relative overflow-hidden pt-32 pb-24 lg:pt-36">
      <SectionLeafAccents variant="fern-monstera" />
      <div className="relative mx-auto max-w-5xl px-6">
        <Link
          href="/projects"
          className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/20 bg-[#0C2117]/85 px-4 py-2 text-xs font-semibold text-[#A7C4B5] transition-transform duration-150 hover:border-emerald-400/50 hover:text-white active:scale-[0.96]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
          <span>{t.projects.backToProjects}</span>
        </Link>

        {/* Specification Header */}
        <HeroMotionScope className="mt-8 border-b border-emerald-500/15 pb-10">
          <div className="hero-left-stagger flex flex-wrap items-center gap-2.5">
            {project.is_final_project && (
              <span className="rounded-full border border-emerald-300/40 bg-[#10B981] px-3 py-1 text-xs font-bold text-[#051B11]">
                {t.projects.finalProject}
              </span>
            )}
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                style.pill
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
              <span>{statusLabel}</span>
            </span>
            <span className="font-mono text-xs text-[#6B8F7E]">
              {formatLocalizedDate(project.created_at, locale)}
            </span>
          </div>

          <h1 className="hero-left-stagger mt-5 text-3xl font-extrabold tracking-tight text-[#F4FBF7] sm:text-5xl">
            {project.title}
          </h1>

          {/* Progress Bar + Action Links */}
          <div className="hero-left-stagger mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B8F7E]">
                  {t.projects.implementationProgress}
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#4ADE80]">
                  {project.progress}%
                </span>
              </div>
              <ProgressBarFill percentage={project.progress} className="h-2" />
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96]"
                >
                  <span>{t.projects.liveDeployment}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              )}

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0C2117]/85 px-5 py-2.5 text-xs font-semibold text-[#F4FBF7] transition-transform duration-150 hover:border-emerald-400/50 active:scale-[0.96]"
                >
                  <Code2
                    className="h-3.5 w-3.5 text-[#4ADE80]"
                    strokeWidth={1.75}
                  />
                  <span>{t.projects.sourceRepository}</span>
                </a>
              )}

              {project.document_url && (
                <a
                  href={project.document_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/60 px-5 py-2.5 text-xs font-semibold text-emerald-200 transition-transform duration-150 hover:bg-[#10B981] hover:text-[#051B11] active:scale-[0.96]"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{t.projects.pdfReport}</span>
                </a>
              )}
            </div>
          </div>
        </HeroMotionScope>

        {/* Main Thumbnail Card */}
        <div className="moss-card mt-10 rounded-3xl p-4">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-emerald-500/15 bg-[#081710]">
            {project.thumbnail_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.thumbnail_url}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProjectMockupPreview project={project} />
            )}
          </div>

          {project.tech_stack.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 px-1">
              <span className="text-xs font-semibold text-[#6B8F7E]">
                {t.projects.techStackLabel}
              </span>
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3 py-1 text-xs font-medium text-[#D1FAE5]"
                >
                  <SkillIcon name={tech} className="h-3.5 w-3.5" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Structured Documentation 01 - 05 */}
        <div className="mt-12 space-y-8">
          <Reveal className="moss-card rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
              {t.projects.overviewSection}
            </p>
            <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#F4FBF7]/90">
              {project.description}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal className="moss-card rounded-3xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.projects.problemSection}
              </p>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#A7C4B5]">
                {project.problem_analysis || t.projects.problemEmpty}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="moss-card rounded-3xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.projects.solutionSection}
              </p>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#A7C4B5]">
                {project.solution || t.projects.solutionEmpty}
              </p>
            </Reveal>
          </div>

          <Reveal className="moss-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-baseline justify-between border-b border-emerald-500/15 pb-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.projects.featuresSection}
              </p>
              <span className="font-mono text-xs text-[#6B8F7E]">
                {String(project.features.length).padStart(2, "0")}{" "}
                {t.projects.modulesWord}
              </span>
            </div>

            {project.features.length > 0 ? (
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <li
                    key={`${feature}-${idx}`}
                    className="flex items-start gap-3 rounded-xl border border-emerald-500/15 bg-[#081710]/70 p-4 text-sm text-[#A7C4B5]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[#4ADE80]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[#6B8F7E]">
                {t.projects.featuresEmpty}
              </p>
            )}
          </Reveal>

          <Reveal>
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.projects.diagramsSection}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F4FBF7]">
                {t.projects.diagramsHeading}
              </h2>
            </div>

            <DiagramLightbox diagrams={diagrams} />
          </Reveal>
        </div>
      </div>
    </article>
  );
}
