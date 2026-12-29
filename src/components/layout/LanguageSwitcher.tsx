"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={cn(
        "inline-flex items-center rounded-full border border-emerald-500/20 bg-[#0C2117]/90 p-1 backdrop-blur-md",
        compact ? "gap-0.5" : "gap-1"
      )}
    >
      {!compact && (
        <span aria-hidden="true" className="pl-2 pr-1 text-[#4ADE80]">
          <Languages className="h-3.5 w-3.5" strokeWidth={1.75} />
        </span>
      )}
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "touch-manipulation rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-transform duration-150 active:scale-[0.96]",
          locale === "en"
            ? "bg-[#1B4D3E] text-[#ECFDF5] shadow-sm shadow-emerald-900/50 ring-1 ring-emerald-400/35"
            : "text-[#9FB8AD] hover:text-white"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        className={cn(
          "touch-manipulation rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-transform duration-150 active:scale-[0.96]",
          locale === "id"
            ? "bg-[#1B4D3E] text-[#ECFDF5] shadow-sm shadow-emerald-900/50 ring-1 ring-emerald-400/35"
            : "text-[#9FB8AD] hover:text-white"
        )}
      >
        ID
      </button>
    </div>
  );
}
