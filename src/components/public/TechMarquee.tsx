"use client";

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

  // Duplicate 2x for seamless single-row rightward marquee (translateX(-50%) -> translateX(0%))
  const marqueeItems = [...items, ...items];

  return (
    <section
      id="skills"
      aria-label={t.skills.heading}
      className="relative z-30 -mt-2 scroll-mt-24 pb-4"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="moss-card rounded-2xl px-5 py-4 shadow-xl shadow-black/30">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-6">
            {/* Left Label */}
            <div className="flex shrink-0 items-baseline justify-between gap-3 lg:block lg:border-r lg:border-emerald-500/15 lg:pr-6">
              <h2 className="text-base font-extrabold tracking-tight text-white">
                {t.skills.heading}
              </h2>
              <p className="mt-0.5 text-[11px] font-medium text-[#6B8F7E]">
                {t.skills.subtitle}
              </p>
            </div>

            {/* Single-Row Continuous Rightward Marquee with Soft Edge Fade */}
            <div className="skills-marquee-mask group relative min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto motion-reduce:[mask-image:none] no-scrollbar">
              <div className="animate-skills-marquee flex w-max items-center whitespace-nowrap py-0.5 hover:[animation-play-state:paused] group-hover:[animation-play-state:paused]">
                {marqueeItems.map((skill, idx) => {
                  const isDuplicate = idx >= items.length;
                  return (
                    <div
                      key={`${skill}-${idx}`}
                      aria-hidden={isDuplicate ? "true" : undefined}
                      className="mr-2.5 inline-flex cursor-pointer select-none touch-manipulation items-center gap-2 rounded-full border border-emerald-500/20 bg-[#0E281C]/90 px-3.5 py-2 text-xs font-semibold text-[#F4FBF7] transition-transform duration-150 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white active:scale-[0.96]"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
