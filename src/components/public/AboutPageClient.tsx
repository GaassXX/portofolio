"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  Download,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
} from "lucide-react";
import {
  HeroMotionScope,
  Reveal,
  SkillBarFill,
  StaggerReveal,
} from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SkillIcon } from "@/components/public/SkillIcon";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import { localizeProfile } from "@/lib/i18n/translations";
import type { Profile } from "@/types/database";

export function AboutPageClient({ profile: rawProfile }: { profile: Profile }) {
  const { locale, t } = useLanguage();
  const profile = localizeProfile(rawProfile, locale);

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("") || "RB";

  const paragraphs = profile.about_detail
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="relative overflow-hidden pt-32 pb-24 lg:pt-36">
      <SectionLeafAccents variant="monstera-fern" />
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header + Origin Route Pill */}
        <HeroMotionScope className="border-b border-emerald-500/15 pb-10">
          <div className="hero-left-stagger mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0F291E]/85 px-4 py-1.5 text-xs font-semibold text-emerald-200">
            <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
            <span>Tangerang</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
            <span>Universitas Esa Unggul</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
            <span className="text-white">{t.about.major}</span>
          </div>

          <h1 className="hero-left-stagger text-4xl font-extrabold tracking-tight text-[#F4FBF7] sm:text-5xl">
            {t.about.titleStart}{" "}
            <span className="text-[#4ADE80]">{t.about.titleAccent}</span>
          </h1>
          <p className="hero-left-stagger mt-3 max-w-2xl text-sm leading-relaxed text-[#A7C4B5]">
            {t.about.subtitle}
          </p>
        </HeroMotionScope>

        {/* Main Content Grid */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Portrait & Quick Info */}
          <div className="space-y-5 lg:col-span-5">
            <div className="moss-card rounded-3xl p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-emerald-500/15 bg-[#081710]">
                {profile.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photo_url}
                    alt={profile.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#133827] to-[#081710] p-6 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-emerald-400/35 bg-emerald-500/15 text-4xl font-extrabold text-white">
                      {initials}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-[#F4FBF7]">
                      {profile.name}
                    </p>
                  </div>
                )}
              </div>

              {/* 3-Column Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-emerald-500/15 bg-[#081710]/80 p-3 text-center">
                  <p className="text-lg font-extrabold text-[#F4FBF7]">
                    {String(profile.years_experience).padStart(2, "0")}+
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6B8F7E]">
                    {t.about.yearsLearning}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/15 bg-[#081710]/80 p-3 text-center">
                  <p className="text-lg font-extrabold text-[#4ADE80]">
                    {String(profile.total_projects).padStart(2, "0")}+
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6B8F7E]">
                    {t.about.projects}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/15 bg-[#081710]/80 p-3 text-center">
                  <p className="text-lg font-extrabold text-[#F4FBF7]">100%</p>
                  <p className="mt-0.5 text-[11px] text-[#6B8F7E]">
                    {t.about.passion}
                  </p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="moss-card space-y-3 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#F4FBF7]">
                    Universitas Esa Unggul
                  </p>
                  <p className="text-xs text-[#6B8F7E]">{t.about.major}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-emerald-500/10 pt-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <p className="text-sm text-[#A7C4B5]">{profile.location}</p>
              </div>
              <div className="flex items-center gap-3 border-t border-emerald-500/10 pt-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate text-sm text-[#A7C4B5] hover:text-white"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>

          {/* Narrative + Education Card + Skill Percentages + Skills */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal className="moss-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-500/15 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                    {t.about.profileNarrative}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#F4FBF7]">
                    {profile.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-[#A7C4B5]">
                    {profile.tagline}
                  </p>
                </div>

                {profile.cv_url ? (
                  <a
                    href={profile.cv_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t.about.downloadCv}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-[#081710]/60 px-4 py-2 text-xs text-[#6B8F7E]">
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t.about.cvPending}</span>
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#A7C4B5]">
                {paragraphs.length > 0 ? (
                  paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))
                ) : (
                  <p>{profile.bio}</p>
                )}
              </div>
            </Reveal>

            {/* Dedicated University & Education Card */}
            <Reveal delay={0.05} className="moss-card rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                    {t.about.educationEyebrow}
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#F4FBF7]">
                    {t.about.educationHeading}
                  </h2>
                </div>
                <span className="rounded-full border border-emerald-500/20 bg-[#081710]/80 px-3.5 py-1 font-mono text-xs text-[#A7C4B5]">
                  {t.about.studyPeriod}
                </span>
              </div>

              {/* University Identity + Semester & GPA Badges */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/15 bg-[#081710]/70 p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-[#4ADE80] shadow-[0_0_16px_rgba(16,185,129,0.2)]">
                    <GraduationCap className="h-6 w-6" strokeWidth={1.85} />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold tracking-tight text-[#F4FBF7] sm:text-lg">
                      {t.about.universityName}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#4ADE80]">
                      {t.about.degreeTitle}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#6B8F7E]">
                      <MapPin className="h-3.5 w-3.5 text-[#34D399]" strokeWidth={1.75} />
                      <span>{t.about.universityLocation}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-[#4ADE80]">
                    {t.about.gpaBadge}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-[#0C2117] px-3 py-1 text-xs font-medium text-[#D1FAE5]">
                    {t.about.semesterBadge}
                  </span>
                </div>
              </div>

              {/* Relevant Coursework Pills */}
              <div className="mt-5">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#D1FAE5]">
                  <BookOpen className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={1.85} />
                  <span>{t.about.courseworkLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.about.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3.5 py-1.5 text-xs font-medium text-[#A7C4B5] transition-colors hover:border-emerald-400/45 hover:text-[#F4FBF7]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Campus Achievement Highlight */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-[#0F291E]/65 p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-[#4ADE80]">
                  <Award className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                    {t.about.achievementLabel}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#ECFDF5] sm:text-sm">
                    {t.about.achievementText}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Skill Percentages */}
            {profile.skill_percentages.length > 0 && (
              <Reveal delay={0.08} className="moss-card rounded-3xl p-6 sm:p-8">
                <div className="mb-6 border-b border-emerald-500/15 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                    {t.about.proficiencyEyebrow}
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#F4FBF7]">
                    {t.about.proficiencyHeading}
                  </h2>
                </div>

                <div className="space-y-5">
                  {profile.skill_percentages.map((skill, idx) => (
                    <SkillBarFill
                      key={idx}
                      name={skill.name}
                      percentage={skill.percentage}
                      index={idx}
                    />
                  ))}
                </div>
              </Reveal>
            )}

            {/* Skills Tag List */}
            <Reveal delay={0.12} className="moss-card rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex items-baseline justify-between border-b border-emerald-500/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                    {t.about.techStackEyebrow}
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#F4FBF7]">
                    {t.about.techStackHeading}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#6B8F7E]">
                  {String(profile.skills.length).padStart(2, "0")}{" "}
                  {t.about.items}
                </span>
              </div>

              <StaggerReveal
                stagger={0.03}
                y={10}
                className="flex flex-wrap gap-2.5"
              >
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="stagger-item inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/20 bg-[#081710]/85 px-3.5 py-2 text-xs font-semibold text-[#F4FBF7] transition-transform duration-150 hover:border-emerald-400/50 hover:bg-emerald-500/15 active:scale-[0.96]"
                  >
                    <SkillIcon name={skill} />
                    <span>{skill}</span>
                  </span>
                ))}
              </StaggerReveal>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
