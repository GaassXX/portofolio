"use client";

import { Leaf } from "lucide-react";
import { HeroMotionScope } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";

type HeaderVariant = "projects" | "experience" | "contact";

export function LocalizedPageHeader({ variant }: { variant: HeaderVariant }) {
  const { t } = useLanguage();
  const content = t[variant];

  return (
    <HeroMotionScope className="mb-10 border-b border-emerald-500/15 pb-10">
      <div className="hero-left-stagger mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#0F291E]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#4ADE80]">
        <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
        <span>{content.eyebrow}</span>
      </div>

      <h1 className="hero-left-stagger text-4xl font-extrabold tracking-tight text-[#F4FBF7] sm:text-5xl">
        {content.titleStart}{" "}
        <span className="text-[#4ADE80]">{content.titleAccent}</span>
      </h1>

      <p className="hero-left-stagger mt-4 max-w-2xl text-sm leading-relaxed text-[#A7C4B5]">
        {content.subtitle}
      </p>
    </HeroMotionScope>
  );
}
