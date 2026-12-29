"use client";

import { Briefcase, GraduationCap, Leaf } from "lucide-react";
import { useMemo, useState } from "react";
import { StaggerReveal, TimelineProgressLine } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localizeExperience } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types/database";

type FilterTab = "all" | "work" | "academic";

export function ExperienceFilterList({
  experiences,
}: {
  experiences: Experience[];
}) {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: "all", label: t.experience.tabAll },
    { key: "work", label: t.experience.tabWork },
    { key: "academic", label: t.experience.tabAcademic },
  ];

  const filtered = useMemo(() => {
    const list =
      activeTab === "all"
        ? experiences
        : experiences.filter((exp) => exp.category === activeTab);
    return list.map((item) => localizeExperience(item, locale));
  }, [activeTab, experiences, locale]);

  const counts = useMemo(
    () => ({
      all: experiences.length,
      work: experiences.filter((e) => e.category === "work").length,
      academic: experiences.filter((e) => e.category === "academic").length,
    }),
    [experiences]
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter experience by category"
        className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-emerald-500/15 pb-6"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "inline-flex touch-manipulation items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-transform duration-150 active:scale-[0.96]",
                isActive
                  ? "border-[#10B981] bg-[#10B981] text-[#051B11]"
                  : "border-emerald-500/20 bg-[#0C2117]/85 text-[#A7C4B5] hover:border-emerald-400/50 hover:text-white"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums",
                  isActive ? "text-[#051B11]/80" : "text-[#6B8F7E]"
                )}
              >
                {String(counts[tab.key]).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="moss-card rounded-2xl p-10 text-center text-sm text-[#6B8F7E]">
          {t.experience.emptyCategory}
        </div>
      ) : (
        <TimelineProgressLine key={activeTab}>
          <StaggerReveal stagger={0.07} y={20} className="space-y-5">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="stagger-item moss-card relative rounded-2xl p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/50 bg-[#0A2217] text-[#4ADE80] shadow-[0_0_14px_rgba(16,185,129,0.35)] sm:-left-[49px]"
                >
                  {item.category === "academic" ? (
                    <GraduationCap className="h-3 w-3" strokeWidth={2} />
                  ) : (
                    <Leaf className="h-3 w-3" strokeWidth={2} />
                  )}
                </span>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#0F2C1E]/90 px-3 py-1 text-[11px] font-semibold text-[#4ADE80]">
                      {item.category === "academic" ? (
                        <>
                          <GraduationCap
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>{t.experience.badgeAcademicLong}</span>
                        </>
                      ) : (
                        <>
                          <Briefcase
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>{t.experience.badgeWorkLong}</span>
                        </>
                      )}
                    </span>

                    <h2 className="mt-3 text-lg font-bold tracking-tight text-[#F4FBF7]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-[#4ADE80]">
                      {item.company}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-emerald-500/20 bg-[#081710]/75 px-3 py-1 font-mono text-xs text-[#A7C4B5]">
                    {item.period}
                  </span>
                </div>

                {item.description && (
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#A7C4B5]">
                    {item.description}
                  </p>
                )}
              </article>
            ))}
          </StaggerReveal>
        </TimelineProgressLine>
      )}
    </div>
  );
}
