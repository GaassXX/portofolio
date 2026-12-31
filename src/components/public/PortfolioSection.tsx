"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderKanban,
  Globe,
  LayoutGrid,
  Leaf,
  List,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ProjectCard } from "@/components/public/ProjectCard";
import { ProjectMockupPreview } from "@/components/public/ProjectMockupPreview";
import { SkillIcon } from "@/components/public/SkillIcon";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { localizeProject } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { Certificate, Project } from "@/types/database";

type PortfolioTab = "projects" | "certificates";
type ViewMode = "grid" | "list";

interface PortfolioSectionProps {
  projects: Project[];
  certificates: Certificate[];
  showArchiveLink?: boolean;
  standalone?: boolean;
}

export function PortfolioSection({
  projects,
  certificates,
  showArchiveLink = false,
  standalone = false,
}: PortfolioSectionProps) {
  const { locale, t } = useLanguage();
  const isId = locale === "id";

  const [activeTab, setActiveTab] = useState<PortfolioTab>("projects");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!lightboxCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCert(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxCert]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    if (!normalizedQuery) return projects;
    return projects.filter((rawProject) => {
      const project = localizeProject(rawProject, locale);
      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        rawProject.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        rawProject.description.toLowerCase().includes(normalizedQuery) ||
        project.tech_stack.some((tech) =>
          tech.toLowerCase().includes(normalizedQuery)
        )
      );
    });
  }, [locale, normalizedQuery, projects]);

  const filteredCertificates = useMemo(() => {
    if (!normalizedQuery) return certificates;
    return certificates.filter((cert) => {
      return (
        cert.title.toLowerCase().includes(normalizedQuery) ||
        cert.issuer.toLowerCase().includes(normalizedQuery) ||
        cert.date.toLowerCase().includes(normalizedQuery) ||
        (cert.category?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [certificates, normalizedQuery]);

  const MOBILE_LIMIT = 3;
  const DESKTOP_LIMIT = 6;
  const isSearching = normalizedQuery.length > 0;
  const isExpanded = showAll || isSearching;

  const visibleProjects = isExpanded
    ? filteredProjects
    : filteredProjects.slice(0, DESKTOP_LIMIT);

  const visibleCertificates = isExpanded
    ? filteredCertificates
    : filteredCertificates.slice(0, DESKTOP_LIMIT);

  const activeTotal =
    activeTab === "projects"
      ? filteredProjects.length
      : filteredCertificates.length;
  const remainingMobile = Math.max(0, activeTotal - MOBILE_LIMIT);
  const remainingDesktop = Math.max(0, activeTotal - DESKTOP_LIMIT);
  const showExpandControl = !isSearching && activeTotal > MOBILE_LIMIT;

  const searchPlaceholder =
    activeTab === "projects"
      ? isId
        ? "Cari proyek..."
        : "Search projects..."
      : isId
        ? "Cari sertifikat..."
        : "Search certificates...";

  const gridViewLabel = isId ? "Tampilan Grid" : "Grid view";
  const listViewLabel = isId ? "Tampilan Daftar" : "List view";
  const viewCredentialLabel = isId ? "Lihat Kredensial" : "View Credential";

  const tabs: Array<{
    key: PortfolioTab;
    label: string;
    count: number;
    icon: typeof FolderKanban;
  }> = [
      {
        key: "projects",
        label: isId ? "Proyek" : "Projects",
        count: projects.length,
        icon: FolderKanban,
      },
      {
        key: "certificates",
        label: isId ? "Sertifikat" : "Certificates",
        count: certificates.length,
        icon: Award,
      },
    ];

  const sectionContent = (
    <div className="relative z-10 mx-auto max-w-7xl px-6">
      {/* Header */}
      <Reveal className="relative z-10 mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#0F291E]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#4ADE80]">
            <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
            <span>{t.home.projectsEyebrow}</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F4FBF7] sm:text-4xl lg:text-[2.6rem]">
            {isId ? "Portofolio" : "Portfolio"}
            <span className="text-[#4ADE80]">.</span>
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A7C4B5]">
            {t.home.projectsSubtitle}
          </p>
        </div>

        {showArchiveLink && (
          <Link
            href="/projects"
            className="group inline-flex touch-manipulation items-center gap-2 self-start rounded-full border border-emerald-400/35 bg-[#0F2E20]/90 px-5 py-2.5 text-sm font-semibold text-[#ECFDF5] transition-transform duration-150 hover:border-emerald-400/60 hover:bg-emerald-500/20 active:scale-[0.96] md:self-auto"
          >
            <span>{t.home.viewAllProjects}</span>
            <ArrowRight
              className="h-4 w-4 text-[#4ADE80] transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>
        )}
      </Reveal>

      {/* Control Bar: 1 Row on Desktop, Responsive Wrap on Mobile */}
      <div className="mb-8 flex flex-col gap-3.5 rounded-2xl border border-emerald-500/20 bg-[#0C2117]/85 p-3 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Left: 2 Tabs Only (Projects & Certificates) with Item Count Badges */}
        <div
          role="tablist"
          aria-label={isId ? "Bagian portofolio" : "Portfolio sections"}
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.key);
                  setShowAll(false);
                }}
                className={cn(
                  "inline-flex touch-manipulation items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.97]",
                  active
                    ? "border-[#34D399]/60 bg-[#10B981] text-[#051B11] shadow-md shadow-emerald-500/20"
                    : "border-emerald-500/15 bg-[#081710]/70 text-[#A7C4B5] hover:border-emerald-400/40 hover:text-[#F4FBF7]"
                )}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[11px] font-bold tabular-nums",
                    active
                      ? "bg-[#051B11]/15 text-[#051B11]"
                      : "bg-emerald-500/15 text-[#4ADE80]"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Search Input + Grid/List View Toggle */}
        <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
          <div className="relative min-w-0 flex-1 sm:w-64 lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B8F7E]"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full rounded-xl border border-emerald-500/20 bg-[#081710]/85 py-2 pl-10 pr-9 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] transition-colors focus:border-[#34D399] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label={t.projects.clearSearch}
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B8F7E] hover:text-white"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={isId ? "Tampilan tata letak" : "Layout view"}
            className="inline-flex shrink-0 items-center rounded-xl border border-emerald-500/20 bg-[#081710]/85 p-1"
          >
            <button
              type="button"
              aria-label={gridViewLabel}
              title={gridViewLabel}
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                viewMode === "grid"
                  ? "bg-[#10B981] text-[#051B11]"
                  : "text-[#6B8F7E] hover:text-[#F4FBF7]"
              )}
            >
              <LayoutGrid className="h-4 w-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              aria-label={listViewLabel}
              title={listViewLabel}
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                viewMode === "list"
                  ? "bg-[#10B981] text-[#051B11]"
                  : "text-[#6B8F7E] hover:text-[#F4FBF7]"
              )}
            >
              <List className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content Area with Smooth Opacity + TranslateY Transition */}
      <div
        key={`${activeTab}-${viewMode}`}
        role="tabpanel"
        className="animate-tab-enter"
      >
        {activeTab === "projects" ? (
          filteredProjects.length === 0 ? (
            <div className="moss-card rounded-2xl p-12 text-center">
              <p className="text-sm font-semibold text-[#F4FBF7]">
                {isSearching
                  ? isId
                    ? "Tidak ada hasil yang ditemukan."
                    : "No results found."
                  : t.projects.emptyTitle}
              </p>
              <p className="mt-1.5 text-sm text-[#A7C4B5]">
                {t.projects.emptyDescription}
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-5 touch-manipulation rounded-full bg-[#10B981] px-5 py-2 text-xs font-semibold text-[#051B11] transition-transform duration-150 hover:bg-[#34D399] active:scale-[0.96]"
                >
                  {t.projects.resetFilters}
                </button>
              )}
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={cn(
                    "h-full",
                    !isExpanded && index >= MOBILE_LIMIT && "hidden md:block"
                  )}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    total={visibleProjects.length}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {visibleProjects.map((rawProject, index) => {
                const project = localizeProject(rawProject, locale);
                return (
                  <div
                    key={project.id}
                    className={cn(
                      !isExpanded && index >= MOBILE_LIMIT && "hidden md:block"
                    )}
                  >
                    <article className="moss-card group flex flex-col overflow-hidden rounded-2xl md:flex-row">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-emerald-500/15 bg-[#0A1E15] md:w-72 md:border-r md:border-b-0"
                    >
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
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                            <span>{t.projects.status[project.status]}</span>
                          </span>
                          {project.is_final_project && (
                            <span className="rounded-full border border-emerald-300/35 bg-[#10B981]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#6EE7B7]">
                              {t.projects.finalProject}
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="group/title inline-flex items-start gap-2"
                        >
                          <h3 className="text-lg font-bold tracking-tight text-[#F4FBF7] transition-colors group-hover/title:text-[#4ADE80]">
                            {project.title}
                          </h3>
                          <ArrowUpRight
                            className="mt-1 h-4 w-4 shrink-0 text-[#6B8F7E] transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-[#4ADE80]"
                            strokeWidth={1.75}
                          />
                        </Link>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A7C4B5]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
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
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-[#ECFDF5] transition-colors hover:bg-emerald-500/25"
                          >
                            <span>{isId ? "Detail" : "Details"}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#4ADE80]" />
                          </Link>
                          {project.demo_url && (
                            <a
                              href={project.demo_url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3 py-1.5 text-xs font-semibold text-[#A7C4B5] transition-colors hover:border-emerald-400/45 hover:text-white"
                            >
                              <Globe className="h-3.5 w-3.5 text-[#4ADE80]" />
                              <span>Demo</span>
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3 py-1.5 text-xs font-semibold text-[#A7C4B5] transition-colors hover:border-emerald-400/45 hover:text-white"
                            >
                              <SocialBrandIcon
                                brand="github"
                                className="h-3.5 w-3.5"
                              />
                              <span>Repo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                  </div>
                );
              })}
            </div>
          )
        ) : filteredCertificates.length === 0 ? (
          <div className="moss-card rounded-2xl p-12 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-[#4ADE80]">
              <Award className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <p className="text-sm font-semibold text-[#F4FBF7]">
              {certificates.length === 0
                ? isId
                  ? "Belum ada sertifikat yang ditambahkan"
                  : "No certificates added yet"
                : isId
                  ? "Tidak ada hasil yang ditemukan."
                  : "No results found."}
            </p>
            <p className="mt-1.5 text-sm text-[#A7C4B5]">
              {certificates.length === 0
                ? isId
                  ? "Sertifikat kompetensi, pelatihan, dan penghargaan akan tampil di sini setelah ditambahkan."
                  : "Competency certificates, courses, and awards will appear here once added."
                : isId
                  ? "Coba gunakan kata kunci pencarian lain."
                  : "Try clearing or adjusting your search query."}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-5 touch-manipulation rounded-full bg-[#10B981] px-5 py-2 text-xs font-semibold text-[#051B11] transition-transform duration-150 hover:bg-[#34D399] active:scale-[0.96]"
              >
                {t.projects.resetFilters}
              </button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCertificates.map((cert, index) => (
              <div
                key={cert.id}
                className={cn(
                  "h-full",
                  !isExpanded && index >= MOBILE_LIMIT && "hidden md:block"
                )}
              >
                <article className="moss-card group flex h-full flex-col overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="relative aspect-[16/11] w-full overflow-hidden border-b border-emerald-500/15 bg-[#081710] text-left focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#051B11]/0 transition-colors duration-200 group-hover:bg-[#051B11]/45">
                    <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#0C2117]/90 px-3 py-1.5 text-xs font-semibold text-[#ECFDF5] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5 text-[#4ADE80]" />
                      <span>{isId ? "Lihat Penuh" : "View Full"}</span>
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      {cert.category ? (
                        <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                          {cert.category}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                          <Award className="h-3 w-3" />
                          <span>{isId ? "Sertifikat" : "Certificate"}</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6B8F7E]">
                        <Calendar className="h-3 w-3 text-[#4ADE80]" />
                        <span>{cert.date}</span>
                      </span>
                    </div>

                    <h3 className="text-base font-bold leading-snug text-[#F4FBF7] transition-colors group-hover:text-[#4ADE80]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#A7C4B5]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-emerald-500/15 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setLightboxCert(cert)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] transition-colors hover:text-[#86EFAC]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>{isId ? "Perbesar" : "Preview"}</span>
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#081710]/85 px-3 py-1 text-[11px] font-semibold text-[#D1FAE5] transition-colors hover:border-emerald-400/50 hover:text-white"
                      >
                        <span>{viewCredentialLabel}</span>
                        <ExternalLink className="h-3 w-3 text-[#4ADE80]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {visibleCertificates.map((cert, index) => (
              <div
                key={cert.id}
                className={cn(
                  !isExpanded && index >= MOBILE_LIMIT && "hidden md:block"
                )}
              >
                <article className="moss-card group flex flex-col overflow-hidden rounded-2xl sm:flex-row">
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-emerald-500/15 bg-[#081710] sm:w-64 sm:border-r sm:border-b-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2.5">
                      {cert.category && (
                        <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                          {cert.category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6B8F7E]">
                        <Calendar className="h-3.5 w-3.5 text-[#4ADE80]" />
                        <span>{cert.date}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-[#F4FBF7] transition-colors group-hover:text-[#4ADE80]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A7C4B5]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-emerald-500/15 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setLightboxCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-[#ECFDF5] transition-colors hover:bg-emerald-500/25"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#4ADE80]" />
                      <span>{isId ? "Lihat Sertifikat" : "Inspect Image"}</span>
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3.5 py-1.5 text-xs font-semibold text-[#D1FAE5] transition-colors hover:border-emerald-400/50 hover:text-white"
                      >
                        <span>{viewCredentialLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#4ADE80]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
              </div>
            ))}
          </div>
        )}

        {/* Responsive Show All / Show Less Pill Button */}
        {showExpandControl && (
          <div
            className={cn(
              "mt-8 flex justify-center",
              activeTotal <= DESKTOP_LIMIT && "md:hidden"
            )}
          >
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0C2117]/85 px-6 py-2.5 text-xs font-semibold text-[#ECFDF5] transition-all duration-200 hover:border-emerald-400/55 hover:bg-emerald-500/15 active:scale-[0.97]"
            >
              {showAll ? (
                <>
                  <span>
                    {isId ? "Tampilkan Lebih Sedikit" : "Show Less"}
                  </span>
                  <ChevronUp
                    className="h-4 w-4 text-[#4ADE80] transition-transform duration-200 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </>
              ) : (
                <>
                  <span>
                    {isId ? "Lihat Semua" : "Show All"}{" "}
                    <span className="font-mono text-[#4ADE80] md:hidden">
                      (+{remainingMobile})
                    </span>
                    {remainingDesktop > 0 && (
                      <span className="hidden font-mono text-[#4ADE80] md:inline">
                        (+{remainingDesktop})
                      </span>
                    )}
                  </span>
                  <ChevronDown
                    className="h-4 w-4 text-[#4ADE80] transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={2}
                  />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Certificate Lightbox Modal rendered via React Portal to escape section stacking context */}
      {lightboxCert &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxCert.title}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            {/* Fixed Top-Right Close Button */}
            <button
              type="button"
              aria-label={isId ? "Tutup pratinjau" : "Close lightbox"}
              title={isId ? "Tutup (ESC)" : "Close (ESC)"}
              onClick={(e) => {
                e.stopPropagation();
                setLightboxCert(null);
              }}
              className="fixed top-5 right-5 z-[10000] inline-flex touch-manipulation items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/90 p-2.5 text-white shadow-xl transition-colors hover:bg-emerald-800 active:scale-95"
            >
              <X className="h-5 w-5" strokeWidth={2.2} />
            </button>

            {/* Centered Certificate Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[94vh] max-w-[94vw] flex-col items-center gap-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxCert.image}
                alt={lightboxCert.title}
                className="max-h-[85vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
              />

              {/* Compact Info & Credential Bar */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-emerald-500/25 bg-[#0C2117]/90 px-4 py-2 text-center backdrop-blur-md">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span className="font-semibold text-[#F4FBF7]">
                    {lightboxCert.title}
                  </span>
                  <span className="text-[#6B8F7E]">&bull;</span>
                  <span className="text-[#A7C4B5]">{lightboxCert.issuer}</span>
                  <span className="text-[#6B8F7E]">&bull;</span>
                  <span className="font-mono text-[#4ADE80]">
                    {lightboxCert.date}
                  </span>
                </div>

                {lightboxCert.credentialUrl && (
                  <a
                    href={lightboxCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-3.5 py-1 text-xs font-semibold text-[#051B11] transition-opacity hover:opacity-90"
                  >
                    <span>{viewCredentialLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );

  if (standalone) {
    return sectionContent;
  }

  return (
    <section id="portfolio" className="relative overflow-hidden py-20 lg:py-24">
      <SectionLeafAccents variant="monstera-fern" />
      {sectionContent}
    </section>
  );
}
