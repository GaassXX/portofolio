"use client";

import { ArrowRight, Leaf } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ExperienceTimeline } from "@/components/public/ExperienceTimeline";
import { PortfolioSection } from "@/components/public/PortfolioSection";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import type { Certificate, Experience, Project } from "@/types/database";

export function HomeSectionsClient({
  projects,
  certificates,
  experiences,
}: {
  projects: Project[];
  certificates: Certificate[];
  experiences: Experience[];
}) {
  const { t } = useLanguage();

  return (
    <>
      {/* Tabbed Portfolio Section (Projects & Certificates) */}
      <PortfolioSection
        projects={projects}
        certificates={certificates}
        showArchiveLink
      />

      {/* Experience & Education Section */}
      <section className="relative overflow-hidden border-t border-emerald-500/15 py-20 lg:py-24">
        <SectionLeafAccents variant="fern-monstera" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                  {t.home.experienceEyebrow}
                </span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#F4FBF7] sm:text-4xl">
                {t.home.experienceHeading}
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A7C4B5]">
                {t.home.experienceSubtitle}
              </p>
            </div>

            <Link
              href="/experience"
              className="group inline-flex touch-manipulation items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96] md:self-auto"
            >
              <span>{t.home.fullTimeline}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </Reveal>

          <ExperienceTimeline experiences={experiences.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}
