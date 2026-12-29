"use client";

import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export interface ArchitectureDiagramItem {
  key: string;
  label: string;
  code: string;
  url: string;
}

export function DiagramLightbox({
  diagrams,
}: {
  diagrams: ArchitectureDiagramItem[];
}) {
  const { t } = useLanguage();
  const [active, setActive] = useState<ArchitectureDiagramItem | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        setZoom(1);
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active]);

  if (diagrams.length === 0) {
    return (
      <div className="moss-card rounded-2xl p-8 text-sm text-[#6B8F7E]">
        {t.projects.diagramsEmpty}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {diagrams.map((diagram) => (
          <button
            key={diagram.key}
            type="button"
            onClick={() => {
              setActive(diagram);
              setZoom(1);
            }}
            className="moss-card group flex flex-col overflow-hidden rounded-2xl text-left"
          >
            <div className="flex items-center justify-between border-b border-emerald-500/15 px-4 py-3 text-xs">
              <span className="font-semibold text-[#F4FBF7]">
                {diagram.label}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4ADE80]">
                <span>{diagram.code}</span>
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </div>

            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#081710] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={diagram.url}
                alt={diagram.label}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="border-t border-emerald-500/10 px-4 py-2.5 text-[11px] font-medium text-[#6B8F7E]">
              {t.projects.clickInspect}
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.label}
          className="fixed inset-0 z-[80] flex flex-col bg-[#081710]/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-emerald-500/15 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-emerald-400/35 bg-emerald-950/70 px-3 py-0.5 font-mono text-[11px] text-[#4ADE80]">
                {active.code}
              </span>
              <h3 className="text-sm font-semibold text-[#F4FBF7]">
                {active.label}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() =>
                  setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117] text-[#A7C4B5] hover:border-emerald-400/50 hover:text-white"
              >
                <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <span className="min-w-12 text-center font-mono text-xs tabular-nums text-[#F4FBF7]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() =>
                  setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117] text-[#A7C4B5] hover:border-emerald-400/50 hover:text-white"
              >
                <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => setZoom(1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117] text-[#A7C4B5] hover:border-emerald-400/50 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => {
                  setActive(null);
                  setZoom(1);
                }}
                className="ml-2 inline-flex h-8 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#0C2117] px-3.5 font-mono text-xs text-[#F4FBF7] hover:border-emerald-400/50"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
                <span>ESC</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setActive(null);
                setZoom(1);
              }
            }}
          >
            <div className="flex min-h-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.url}
                alt={active.label}
                style={{ transform: `scale(${zoom})` }}
                className="max-h-[82vh] max-w-full origin-center rounded-2xl border border-emerald-500/20 bg-[#0C2117] object-contain transition-transform duration-200"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
