"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ProjectNotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 pt-28">
      <div className="moss-card max-w-md rounded-3xl p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
          {t.projects.notFoundEyebrow}
        </p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F4FBF7]">
          {t.projects.notFoundTitle}
        </h1>
        <p className="mt-2 text-sm text-[#A7C4B5]">
          {t.projects.notFoundDescription}
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-5 py-2.5 text-xs font-semibold text-white hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{t.projects.backToProjects}</span>
        </Link>
      </div>
    </div>
  );
}
