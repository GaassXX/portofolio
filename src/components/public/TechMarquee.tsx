"use client";

import { StaggerReveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SkillIcon } from "./SkillIcon";

export function TechMarquee({ skills }: { skills: string[] }) {
  const { t } = useLanguage();
  const items =
    skills.length > 0
      ? skills
      : [
          "Laravel",
          "Flutter",
          "Python",
          "Docker",
          "MySQL",
          "Linux",
          "Git",
          "Networking",
        ];

  return (
    <section
      id="skills"
      aria-label={t.skills.heading}
      className="relative z-30 -mt-2 scroll-mt-24 pb-4"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="moss-card rounded-2xl px-5 py-5 shadow-xl shadow-black/30">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
            {/* Left Label */}
            <div className="shrink-0 lg:border-r lg:border-emerald-500/15 lg:pr-6">
              <h2 className="text-base font-extrabold tracking-tight text-white">
                {t.skills.heading}
              </h2>
              <p className="mt-0.5 text-[11px] font-medium text-[#6B8F7E]">
                {t.skills.subtitle}
              </p>
            </div>

            {/* Wrapped Colored Devicon Skill Pills */}
            <StaggerReveal
              stagger={0.04}
              y={16}
              className="flex min-w-0 flex-1 flex-wrap items-center gap-2"
            >
              {items.map((skill) => (
                <div
                  key={skill}
                  className="stagger-item inline-flex cursor-pointer select-none touch-manipulation items-center gap-2 rounded-full border border-emerald-500/20 bg-[#0E281C]/90 px-3.5 py-2 text-xs font-semibold text-[#F4FBF7] transition-transform duration-150 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white active:scale-[0.96]"
                >
                  <SkillIcon name={skill} />
                  <span>{skill}</span>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
