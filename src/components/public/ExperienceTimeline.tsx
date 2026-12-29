"use client";

import { Briefcase, GraduationCap, Leaf } from "lucide-react";
import { Reveal, TimelineProgressLine } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localizeExperience } from "@/lib/i18n/translations";
import type { Experience } from "@/types/database";

export function ExperienceTimeline({
  experiences,
}: {
  experiences: Experience[];
}) {
  const { locale, t } = useLanguage();

  if (experiences.length === 0) {
    return (
      <div className="moss-card rounded-2xl p-8 text-sm text-[#6B8F7E]">
        {t.experience.emptyTimeline}
      </div>
    );
  }

  return (
    <TimelineProgressLine>
      <div className="space-y-5">
        {experiences.map((rawItem, idx) => {
          const item = localizeExperience(rawItem, locale);
          return (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="moss-card relative rounded-2xl p-6">
                {/* Circular Emerald Botanical Leaf Node on the Vine */}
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
                          <span>{t.experience.badgeAcademicShort}</span>
                        </>
                      ) : (
                        <>
                          <Briefcase
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>{t.experience.badgeWorkShort}</span>
                        </>
                      )}
                    </span>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-[#F4FBF7]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#4ADE80]">
                      {item.company}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-emerald-500/20 bg-[#081710]/75 px-3 py-1 font-mono text-xs text-[#A7C4B5]">
                    {item.period}
                  </span>
                </div>

                {item.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#A7C4B5]">
                    {item.description}
                  </p>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </TimelineProgressLine>
  );
}
