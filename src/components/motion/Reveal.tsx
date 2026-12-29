"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function isExplicitMotionDisabled(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.motion === "reduced";
}

function observeOnce(
  element: Element,
  onEnter: () => void,
  rootMargin = "0px 0px -8% 0px"
): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onEnter();
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.disconnect();
          onEnter();
          break;
        }
      }
    },
    { threshold: 0.08, rootMargin }
  );

  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * HeroMotionScope:
 * - `.hero-left-stagger`: staggered fade-up (opacity + translateY(20px) -> 0)
 * - `.hero-center-portrait`: gentle scale(0.94) -> scale(1) + fade when entering viewport
 * - `.hero-right-slide`: staggered fade-up when entering viewport on mobile, or slide-in on desktop
 */
export function HeroMotionScope({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scopeRef.current;
    if (!container || isExplicitMotionDisabled()) return;

    const isMobileViewport = window.innerWidth < 1024;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const leftItems = Array.from(
        container.querySelectorAll<HTMLElement>(".hero-left-stagger")
      );
      if (leftItems.length > 0) {
        gsap.set(leftItems, { opacity: 0, y: 20 });
        cleanups.push(
          observeOnce(leftItems[0], () => {
            gsap.to(leftItems, {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            });
          })
        );
      }

      const portraits = Array.from(
        container.querySelectorAll<HTMLElement>(".hero-center-portrait")
      );
      portraits.forEach((portrait) => {
        gsap.set(portrait, { opacity: 0, scale: 0.94 });
        cleanups.push(
          observeOnce(portrait, () => {
            gsap.to(portrait, {
              opacity: 1,
              scale: 1,
              duration: 0.9,
              delay: isMobileViewport ? 0.05 : 0.12,
              ease: "power3.out",
              clearProps: "transform",
            });
          })
        );
      });

      const rightItems = Array.from(
        container.querySelectorAll<HTMLElement>(".hero-right-slide")
      );
      if (rightItems.length > 0) {
        if (isMobileViewport) {
          rightItems.forEach((item, index) => {
            gsap.set(item, { opacity: 0, y: 20 });
            cleanups.push(
              observeOnce(item, () => {
                gsap.to(item, {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: "power3.out",
                  clearProps: "transform",
                });
              })
            );
          });
        } else {
          gsap.set(rightItems, { opacity: 0, x: 24 });
          cleanups.push(
            observeOnce(rightItems[0], () => {
              gsap.to(rightItems, {
                opacity: 1,
                x: 0,
                duration: 0.78,
                delay: 0.16,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform",
              });
            })
          );
        }
      }
    }, container);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

/**
 * StaggerReveal: IntersectionObserver + GSAP staggered entrance (opacity + translateY only) for `.stagger-item` children.
 */
export function StaggerReveal({
  children,
  className,
  stagger = 0.07,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isExplicitMotionDisabled()) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>(".stagger-item"));
    if (items.length === 0) return;

    let stopObserve = () => {};
    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y });
      stopObserve = observeOnce(el, () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
        });
      });
    }, el);

    return () => {
      stopObserve();
      ctx.revert();
    };
  }, [stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Reveal: IntersectionObserver + GSAP reveal (opacity + translateY only) for sections and cards.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isExplicitMotionDisabled()) return;

    let stopObserve = () => {};
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y });
      stopObserve = observeOnce(el, () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.68,
          delay,
          ease: "power3.out",
          clearProps: "transform",
        });
      });
    }, el);

    return () => {
      stopObserve();
      ctx.revert();
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * ProgressBarFill: thin blue progress bar animated via GPU transform (scaleX) on viewport entry.
 */
export function ProgressBarFill({
  percentage,
  className,
  barClassName,
}: {
  percentage: number;
  className?: string;
  barClassName?: string;
}) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const clamped = Math.max(0, Math.min(100, percentage));

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    if (isExplicitMotionDisabled()) {
      el.style.transform = "scaleX(1)";
      return;
    }

    let stopObserve = () => {};
    const ctx = gsap.context(() => {
      gsap.set(el, { scaleX: 0 });
      stopObserve = observeOnce(
        el,
        () => {
          gsap.to(el, {
            scaleX: 1,
            duration: 0.85,
            ease: "power3.out",
          });
        },
        "0px 0px -4% 0px"
      );
    }, el);

    return () => {
      stopObserve();
      ctx.revert();
    };
  }, [clamped]);

  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-white/10",
        className
      )}
    >
      <div
        ref={barRef}
        className={cn(
          "h-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#4ADE80]",
          barClassName
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

/**
 * SkillBarFill: fills proficiency bars on /about via GPU transform (scaleX) when entering viewport.
 */
export function SkillBarFill({
  name,
  percentage,
  index,
}: {
  name: string;
  percentage: number;
  index: number;
}) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const clamped = Math.max(0, Math.min(100, percentage));

  useEffect(() => {
    const bar = barRef.current;
    const val = valueRef.current;
    if (!bar) return;

    if (isExplicitMotionDisabled()) {
      bar.style.transform = "scaleX(1)";
      if (val) val.textContent = `${clamped}%`;
      return;
    }

    const counter = { current: 0 };
    let stopObserve = () => {};

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0 });
      stopObserve = observeOnce(bar, () => {
        gsap.to(bar, {
          scaleX: 1,
          duration: 0.95,
          delay: index * 0.06,
          ease: "power3.out",
        });

        if (val) {
          gsap.to(counter, {
            current: clamped,
            duration: 0.95,
            delay: index * 0.06,
            ease: "power3.out",
            onUpdate: () => {
              val.textContent = `${Math.round(counter.current)}%`;
            },
          });
        }
      });
    }, bar);

    return () => {
      stopObserve();
      ctx.revert();
    };
  }, [clamped, index]);

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-[#F8FAFC]">{name}</span>
        <span
          ref={valueRef}
          className="font-mono text-xs tabular-nums text-[#4ADE80]"
        >
          {clamped}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-500/10">
        <div
          ref={barRef}
          className="h-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#4ADE80]"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

/**
 * TimelineProgressLine: vertical scrubbed cobalt blue progress line along Experience timeline.
 */
export function TimelineProgressLine({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    if (isExplicitMotionDisabled()) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={cn("relative pl-8 sm:pl-12", className)}>
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-emerald-500/15"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#4ADE80] via-[#10B981] to-[#065F46] shadow-[0_0_12px_rgba(52,211,153,0.45)]"
        style={{ transform: "scaleY(0)" }}
      />
      {children}
    </div>
  );
}
