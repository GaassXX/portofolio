"use client";

import { Briefcase, GraduationCap, Leaf } from "lucide-react";
import { Reveal, TimelineProgressLine } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { localizeExperience } from "@/lib/i18n/translations";
import type { Experience, ExperienceCategory } from "@/types/database";

/**
 * Double-ring glowing botanical medallion node (`Work` / `Academic`) centered on the x=22 vine stem,
 * paired with a subtle left card pointer notch matching the reference video.
 */
export function VineNodeMarker({ category }: { category: ExperienceCategory }) {
  return (
    <>
      {/* Double-Ring Glowing Emerald Medallion Centered on the Lush S-Curve Vine (SVG x = 56px) */}
      <span
        data-vine-node
        aria-hidden="true"
        className="absolute -left-[45px] top-5 flex h-10 w-10 items-center justify-center sm:-left-[45px]"
      >
        {/* Soft Outer Aura Halo Ring (Blooms when Vine Beam Reaches Node) */}
        <span
          data-vine-halo
          className="pointer-events-none absolute inset-0 transform-gpu rounded-full border border-emerald-300/25 bg-emerald-400/[0.08] shadow-[0_0_20px_rgba(52,211,153,0.35)] will-change-[transform,opacity]"
        />

        {/* Crisp Luminous Inner Medallion Ring */}
        <span
          data-vine-badge
          className="relative z-10 flex h-7 w-7 transform-gpu items-center justify-center rounded-full border-[1.75px] border-[#6EE7B7] bg-[#0B261A] text-[#6EE7B7] shadow-[0_0_10px_rgba(110,231,183,0.4)] will-change-transform"
        >
          {category === "academic" ? (
            <GraduationCap className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <Leaf
              className="h-3.5 w-3.5 fill-[#4ADE80]/30"
              strokeWidth={2}
            />
          )}
        </span>
      </span>

      {/* Subtle Diamond Pointer Notch on Card Left Edge Facing the Medallion */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[6px] top-[34px] h-3 w-3 rotate-45 border-b border-l border-emerald-500/25 bg-[#0E281C]"
      />
    </>
  );
}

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
                {/* Circular Emerald Node + Blooming Root/Leaf Offshoots */}
                <VineNodeMarker category={item.category} />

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
