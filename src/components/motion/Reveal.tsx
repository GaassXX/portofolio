"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function isExplicitMotionDisabled(): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  return document.documentElement.dataset.motion === "reduced";
}

function observeOnce(
  element: Element,
  onEnter: () => void,
  rootMargin = "0px 0px -8% 0px"
): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onEnter();
    return () => { };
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
      const vh = window.innerHeight;
      const isBelowFold = (el: HTMLElement) =>
        el.getBoundingClientRect().top >= vh * 0.95;

      // Never hide already-visible above-the-fold Hero items on hydration (prevents blink/flash).
      const leftItems = Array.from(
        container.querySelectorAll<HTMLElement>(".hero-left-stagger")
      ).filter(isBelowFold);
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

      const rightItems = Array.from(
        container.querySelectorAll<HTMLElement>(".hero-right-slide")
      ).filter(isBelowFold);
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

    let stopObserve = () => { };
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

    let stopObserve = () => { };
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
 * ProgressBarFill: emerald progress bar animated via GPU transform (scaleX) on viewport entry.
 * Observes the full-width outer track (never the scaleX(0) inner bar) so IntersectionObserver always fires.
 * Optionally renders the header label + animated percentage counter matching SkillBarFill on /about.
 */
export function ProgressBarFill({
  percentage,
  label,
  className,
  barClassName,
}: {
  percentage: number;
  label?: string;
  className?: string;
  barClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const clamped = Math.max(0, Math.min(100, percentage));

  useEffect(() => {
    const track = trackRef.current;
    const bar = barRef.current;
    const val = valueRef.current;
    if (!track || !bar) return;

    if (isExplicitMotionDisabled()) {
      bar.style.transform = "scaleX(1)";
      if (val) val.textContent = `${clamped}%`;
      return;
    }

    const counter = { current: 0 };
    let stopObserve = () => { };

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0 });
      if (val) val.textContent = "0%";

      stopObserve = observeOnce(
        track,
        () => {
          gsap.to(bar, {
            scaleX: 1,
            duration: 0.95,
            ease: "power3.out",
          });

          if (val) {
            gsap.to(counter, {
              current: clamped,
              duration: 0.95,
              ease: "power3.out",
              onUpdate: () => {
                val.textContent = `${Math.round(counter.current)}%`;
              },
            });
          }
        },
        "0px 0px -4% 0px"
      );
    }, track);

    return () => {
      stopObserve();
      ctx.revert();
    };
  }, [clamped]);

  return (
    <div>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-[#6B8F7E]">{label}</span>
          <span
            ref={valueRef}
            className="font-mono font-semibold tabular-nums text-[#4ADE80]"
          >
            {clamped}%
          </span>
        </div>
      )}
      <div
        ref={trackRef}
        className={cn(
          "h-1.5 w-full overflow-hidden rounded-full bg-emerald-500/15",
          className
        )}
      >
        <div
          ref={barRef}
          className={cn(
            "h-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#4ADE80] shadow-[0_0_10px_rgba(74,222,128,0.45)]",
            barClassName
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const clamped = Math.max(0, Math.min(100, percentage));

  useEffect(() => {
    const track = trackRef.current;
    const bar = barRef.current;
    const val = valueRef.current;
    if (!track || !bar) return;

    if (isExplicitMotionDisabled()) {
      bar.style.transform = "scaleX(1)";
      if (val) val.textContent = `${clamped}%`;
      return;
    }

    const counter = { current: 0 };
    let stopObserve = () => { };

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0 });
      stopObserve = observeOnce(track, () => {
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
    }, track);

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
      <div
        ref={trackRef}
        className="h-2 w-full overflow-hidden rounded-full bg-emerald-500/10"
      >
        <div
          ref={barRef}
          className="h-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#4ADE80]"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

const VINE_NODE_X = 56;

interface VineSpanArtwork {
  id: string;
  yStart: number;
  yEnd: number;
  styleIndex: number;
  midX: number;
  midY: number;
}

interface VineGeometry {
  svgHeight: number;
  mainPath: string;
  spans: VineSpanArtwork[];
  tailStartY: number;
  tailPath: string;
}

/**
 * Evaluates a cubic Bezier point at parameter t in [0, 1].
 */
function cubicPoint(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  t: number
): { x: number; y: number } {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x:
      mt2 * mt * x0 +
      3 * mt2 * t * x1 +
      3 * mt * t2 * x2 +
      t2 * t * x3,
    y:
      mt2 * mt * y0 +
      3 * mt2 * t * y1 +
      3 * mt * t2 * y2 +
      t2 * t * y3,
  };
}

function buildLushVineGeometry(
  containerHeight: number,
  rawNodeCentersY: number[]
): VineGeometry {
  const safeH = Math.max(260, Math.round(containerHeight));
  const nodeYs =
    rawNodeCentersY.length > 0
      ? rawNodeCentersY
      : [40, Math.round(safeH * 0.42), Math.round(safeH * 0.78)];

  const firstY = Math.max(24, nodeYs[0] ?? 40);
  const lastY = nodeYs[nodeYs.length - 1] ?? safeH - 60;
  const tailEndY = Math.max(safeH + 18, lastY + 115);
  const svgHeight = tailEndY + 18;

  let d = `M ${VINE_NODE_X} ${firstY}`;
  const spans: VineSpanArtwork[] = [];
  let spanCounter = 0;

  for (let i = 0; i < nodeYs.length - 1; i += 1) {
    const y0 = nodeYs[i];
    const y1 = nodeYs[i + 1];
    const h = Math.max(60, y1 - y0);

    if (h > 250) {
      // Tall card (e.g. mobile): split into 2 smooth C1-continuous lush arcs with vertical midpoint tangent at x = 32
      const yMid = Math.round((y0 + y1) / 2);
      const h1 = yMid - y0;
      const h2 = y1 - yMid;

      // Sub-arc 1: (56, y0) -> smooth outward curve -> (32, yMid) with vertical tangent
      const a1cp1x = 24;
      const a1cp1y = +(y0 + h1 * 0.34).toFixed(1);
      const a1cp2x = 32;
      const a1cp2y = +(yMid - h1 * 0.34).toFixed(1);
      d += ` C ${a1cp1x} ${a1cp1y}, ${a1cp2x} ${a1cp2y}, 32 ${yMid}`;

      const mid1 = cubicPoint(
        VINE_NODE_X,
        y0,
        a1cp1x,
        a1cp1y,
        a1cp2x,
        a1cp2y,
        32,
        yMid,
        0.5
      );
      spans.push({
        id: `span-${spanCounter}`,
        yStart: y0,
        yEnd: yMid,
        styleIndex: spanCounter % 2,
        midX: +mid1.x.toFixed(1),
        midY: +mid1.y.toFixed(1),
      });
      spanCounter += 1;

      // Sub-arc 2: (32, yMid) with matching vertical tangent -> deep left curve -> (56, y1)
      const a2cp1x = 32;
      const a2cp1y = +(yMid + h2 * 0.32).toFixed(1);
      const a2cp2x = 16;
      const a2cp2y = +(y1 - h2 * 0.34).toFixed(1);
      d += ` C ${a2cp1x} ${a2cp1y}, ${a2cp2x} ${a2cp2y}, ${VINE_NODE_X} ${y1}`;

      const mid2 = cubicPoint(
        32,
        yMid,
        a2cp1x,
        a2cp1y,
        a2cp2x,
        a2cp2y,
        VINE_NODE_X,
        y1,
        0.5
      );
      spans.push({
        id: `span-${spanCounter}`,
        yStart: yMid,
        yEnd: y1,
        styleIndex: spanCounter % 2,
        midX: +mid2.x.toFixed(1),
        midY: +mid2.y.toFixed(1),
      });
      spanCounter += 1;
    } else {
      // Compact card (desktop): 1 graceful wide arc sweeping left between nodes
      const pullLeftX = spanCounter % 2 === 0 ? 22 : 16;
      const cp1x = pullLeftX + 6;
      const cp1y = +(y0 + h * 0.32).toFixed(1);
      const cp2x = pullLeftX;
      const cp2y = +(y0 + h * 0.68).toFixed(1);

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${VINE_NODE_X} ${y1}`;

      const mid = cubicPoint(
        VINE_NODE_X,
        y0,
        cp1x,
        cp1y,
        cp2x,
        cp2y,
        VINE_NODE_X,
        y1,
        0.5
      );

      spans.push({
        id: `span-${spanCounter}`,
        yStart: y0,
        yEnd: y1,
        styleIndex: spanCounter % 2,
        midX: +mid.x.toFixed(1),
        midY: +mid.y.toFixed(1),
      });
      spanCounter += 1;
    }
  }

  // Graceful trailing S-curve root tail below the last node ending in an organic bottom spiral curl
  const tailH = tailEndY - lastY;
  const t1y = +(lastY + tailH * 0.38).toFixed(1);
  const t2y = +(lastY + tailH * 0.72).toFixed(1);
  const tEndY = +(tailEndY - 8).toFixed(1);
  const tailSegment = ` C 60 ${t1y}, 24 ${t2y}, 46 ${tEndY}`;
  d += tailSegment;

  // Bottom decorative spiral curl branching off the tail end
  const spiralBaseY = tEndY - 12;
  const tailPath = `M 44 ${spiralBaseY} C 56 ${spiralBaseY - 20}, 78 ${spiralBaseY - 14}, 72 ${spiralBaseY + 2} C 68 ${spiralBaseY + 12}, 57 ${spiralBaseY + 10}, 58 ${spiralBaseY + 1}`;

  return {
    svgHeight,
    mainPath: d,
    spans,
    tailStartY: lastY,
    tailPath,
  };
}

/**
 * Reusable glowing tropical vine leaf anchored at local (0, 0) inside a translated group,
 * so GSAP can scale cleanly from (0, 0) without ever needing svgOrigin / getBBox lookups.
 */
function GlowingVineLeaf({
  ax,
  ay,
  angleDeg,
  scale = 1,
  gradId,
  yTrigger,
}: {
  ax: number;
  ay: number;
  angleDeg: number;
  scale?: number;
  gradId: string;
  yTrigger: number;
}) {
  return (
    <g transform={`translate(${ax.toFixed(1)} ${ay.toFixed(1)})`}>
      <g
        data-vine-leaf
        data-leaf-y={Math.round(yTrigger)}
        className="transform-gpu"
      >
        <g transform={`rotate(${angleDeg}) scale(${scale})`}>
          {/* Curved Petiole */}
          <path
            d="M 0 0 Q 2.5 -2.5 5 -4"
            stroke="#4ADE80"
            strokeWidth="1.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Lush Glowing Pointed Leaf Blade */}
          <path
            d="M 4 -3.5 C 8 -12.5, 19 -14.5, 26 -9.5 C 21 -2.5, 11.5 1.5, 4 -3.5 Z"
            fill={`url(#${gradId})`}
            stroke="#A7F3D0"
            strokeOpacity="0.6"
            strokeWidth="0.75"
          />
          {/* Center Luminous Midrib Vein */}
          <path
            d="M 5 -4 Q 14.5 -8.5 23.5 -9.2"
            stroke="#DCFCE7"
            strokeOpacity="0.65"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function VineSparkleDot({
  x,
  y,
  r,
  op,
}: {
  x: number;
  y: number;
  r: number;
  op: number;
}) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <g
        data-vine-sparkle
        data-sparkle-y={Math.round(y)}
        data-target-opacity={String(op)}
        className="transform-gpu"
      >
        <circle cx="0" cy="0" r={+(r * 2.1).toFixed(1)} fill="#4ADE80" fillOpacity="0.2" />
        <circle cx="0" cy="0" r={r} fill="#DCFCE7" />
      </g>
    </g>
  );
}

/**
 * TimelineProgressLine: Lush biophilic glowing S-curve vine system matching the reference:
 * - Wide, luminous emerald S-curve vine passing through each circular node center (x=56)
 * - Rich glowing emerald leaves, compound fern sprigs, and curly spiral tendrils along every arc
 * - Twinkling emerald firefly/spore sparkles around the vine
 * - 100% scroll-scrubbed (`strokeDashoffset`, `scale`, `opacity`) & reversible
 */
export function TimelineProgressLine({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const vineRevealRef = useRef<HTMLDivElement | null>(null);

  const rawId = useId();
  const safeUid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const stemGradId = `lush-vine-stem-${safeUid}`;
  const leafGradId = `lush-vine-leaf-${safeUid}`;

  const [geo, setGeo] = useState<VineGeometry>(() =>
    buildLushVineGeometry(680, [40, 228, 416, 604])
  );

  // Measure container height & exact circular node Y centers
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastSignature = "";

    const measureGeometry = () => {
      const nextH = Math.max(240, container.offsetHeight);
      const containerRect = container.getBoundingClientRect();
      const nodes = Array.from(
        container.querySelectorAll<HTMLElement>("[data-vine-node]")
      );
      const centersY = nodes.map((node) => {
        const r = node.getBoundingClientRect();
        return Math.round(r.top + r.height / 2 - containerRect.top);
      });

      const signature = `${nextH}:${centersY.join(",")}`;
      if (signature === lastSignature) return;
      lastSignature = signature;

      setGeo(buildLushVineGeometry(nextH, centersY));
    };

    measureGeometry();

    let resizeTimer: number | undefined;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            measureGeometry();
            ScrollTrigger.refresh();
          }, 80);
        })
        : null;

    ro?.observe(container);

    return () => {
      window.clearTimeout(resizeTimer);
      ro?.disconnect();
    };
  }, []);

  // Compositor-only GPU reveal (single clip-path tween + lightweight per-span one-shot triggers).
  // Zero per-frame SVG path re-rasterization or strokeDashoffset repaints!
  useEffect(() => {
    const container = containerRef.current;
    const vineReveal = vineRevealRef.current;
    if (!container || !vineReveal) return;

    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>("[data-vine-node]")
    );

    if (isExplicitMotionDisabled()) {
      vineReveal.style.clipPath = "inset(0 0 0% 0)";
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Single GPU-composited clip-path reveal sweeping smoothly down the entire pre-rasterized vine SVG
      gsap.fromTo(
        vineReveal,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );

      // 2. Lightweight one-shot pop for each circular medallion node (fires once on enter, reverses on scroll back)
      nodes.forEach((node, idx) => {
        const halo = node.querySelector<HTMLElement>("[data-vine-halo]");
        const badge = node.querySelector<HTMLElement>("[data-vine-badge]");

        if (halo) {
          gsap.fromTo(
            halo,
            {
              scale: idx === 0 ? 0.85 : 0.5,
              opacity: idx === 0 ? 0.75 : 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              ease: "back.out(1.8)",
              scrollTrigger: {
                trigger: node,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (badge) {
          gsap.fromTo(
            badge,
            {
              scale: idx === 0 ? 0.92 : 0.8,
              opacity: idx === 0 ? 0.9 : 0.45,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
              scrollTrigger: {
                trigger: node,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, container);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [geo]);

  return (
    <div
      ref={containerRef}
      className={cn("relative pl-16 sm:pl-20", className)}
    >
      {/* Static Faint Background Vine Guide (Rasterized once, never repainted) */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 76 ${geo.svgHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: `${geo.svgHeight}px` }}
        className="pointer-events-none absolute top-0 -left-4 w-[76px] overflow-visible sm:left-0"
      >
        <path
          d={geo.mainPath}
          stroke="rgba(52, 211, 153, 0.14)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* GPU-Composited Reveal Wrapper (Single clip-path animation — zero SVG re-stroking per frame!) */}
      <div
        ref={vineRevealRef}
        aria-hidden="true"
        style={{
          height: `${geo.svgHeight}px`,
          willChange: "clip-path",
          clipPath: "inset(0 0 100% 0)",
        }}
        className="pointer-events-none absolute top-0 -left-7 w-[112px] pl-3 transform-gpu sm:-left-3"
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 76 ${geo.svgHeight}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ height: `${geo.svgHeight}px` }}
          className="w-[76px] overflow-visible"
        >
          <defs>
            <linearGradient
              id={stemGradId}
              x1="38"
              y1="0"
              x2="38"
              y2={geo.svgHeight}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="45%" stopColor="#34D399" />
              <stop offset="85%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.65" />
            </linearGradient>

            <linearGradient
              id={leafGradId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="50%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {/* Lightweight Duplicate Glow Path (no feGaussianBlur / drop-shadow) */}
          <path
            d={geo.mainPath}
            stroke="#34D399"
            strokeWidth="7.5"
            opacity="0.2"
            strokeLinecap="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />

          {/* Main S-Curve Vine Stem */}
          <path
            d={geo.mainPath}
            stroke={`url(#${stemGradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />

        {/* Lush Leaves, Compound Sprigs, Curly Spiral Tendrils & Firefly Spores per Span */}
        {geo.spans.map((span) => {
          const h = span.yEnd - span.yStart;
          const y25 = span.yStart + h * 0.24;
          const y42 = span.yStart + h * 0.42;
          const y56 = span.yStart + h * 0.56;
          const y72 = span.yStart + h * 0.72;
          const y84 = span.yStart + h * 0.84;

          if (span.styleIndex === 0) {
            // Style 0 (e.g. Node 1 -> Node 2): Compound fern sprig top-left, bright leaves, sweeping left curl, leaf before next node
            return (
              <g key={span.id}>
                {/* Sweeping Left Curly Tendril */}
                <path
                  data-vine-tendril
                  data-tendril-y={Math.round(y72)}
                  d={`M ${span.midX + 6} ${y72 - 8} C ${span.midX - 8} ${y72 - 16}, ${span.midX - 28} ${y72 - 10}, ${span.midX - 24} ${y72 + 4}`}
                  stroke="#34D399"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Compound 6-Leaflet Fern Sprig Branching Top-Left */}
                <g transform={`translate(${(span.midX + 8).toFixed(1)} ${(y25 + 16).toFixed(1)})`}>
                  <g
                    data-vine-leaf
                    data-leaf-y={Math.round(y25)}
                    className="transform-gpu"
                  >
                    <path
                      d="M 0 0 Q -12 -14 -26 -28"
                      stroke="#4ADE80"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                    {[
                      { dx: -25, dy: -28, rot: -135, sc: 0.44 },
                      { dx: -19, dy: -22, rot: -170, sc: 0.48 },
                      { dx: -18, dy: -23, rot: -75, sc: 0.48 },
                      { dx: -13, dy: -16, rot: -165, sc: 0.5 },
                      { dx: -12, dy: -17, rot: -70, sc: 0.5 },
                      { dx: -7, dy: -10, rot: -155, sc: 0.46 },
                    ].map((lf, idx) => (
                      <g
                        key={idx}
                        transform={`translate(${lf.dx} ${lf.dy}) rotate(${lf.rot}) scale(${lf.sc})`}
                      >
                        <path
                          d="M 0 0 C 6 -8, 17 -9, 23 -4 C 17 2, 7 5, 0 0 Z"
                          fill={`url(#${leafGradId})`}
                          stroke="#A7F3D0"
                          strokeOpacity="0.45"
                          strokeWidth="0.9"
                        />
                      </g>
                    ))}
                  </g>
                </g>

                {/* Bright Pointed Leaves Along the Arc */}
                <GlowingVineLeaf
                  ax={span.midX + 10}
                  ay={y25 + 4}
                  angleDeg={-68}
                  scale={0.78}
                  gradId={leafGradId}
                  yTrigger={y25}
                />
                <GlowingVineLeaf
                  ax={span.midX + 4}
                  ay={y42}
                  angleDeg={-24}
                  scale={0.68}
                  gradId={leafGradId}
                  yTrigger={y42}
                />
                <GlowingVineLeaf
                  ax={span.midX - 1}
                  ay={y56}
                  angleDeg={-162}
                  scale={0.76}
                  gradId={leafGradId}
                  yTrigger={y56}
                />
                <GlowingVineLeaf
                  ax={span.midX + 8}
                  ay={y72 - 6}
                  angleDeg={-38}
                  scale={0.95}
                  gradId={leafGradId}
                  yTrigger={y72}
                />

                {/* Twinkling Emerald Firefly Spores */}
                {[
                  { x: 10, y: y25 - 6, r: 2.1, op: 0.9 },
                  { x: 46, y: y25 + 8, r: 1.5, op: 0.75 },
                  { x: 6, y: y42 + 6, r: 1.6, op: 0.8 },
                  { x: 44, y: y56 - 4, r: 2.0, op: 0.85 },
                  { x: 14, y: y72 + 12, r: 1.8, op: 0.8 },
                  { x: 24, y: y84, r: 1.4, op: 0.7 },
                ].map((sp, i) => (
                  <VineSparkleDot
                    key={i}
                    x={sp.x}
                    y={sp.y}
                    r={sp.r}
                    op={sp.op}
                  />
                ))}
              </g>
            );
          }

          // Style 1 (e.g. Node 2 -> Node 3): Lush large glowing leaves, inner right spiral curl + tiny buds, outer left spiral curl
          return (
            <g key={span.id}>
              {/* Inner Right Spiral Curl Tendril */}
              <path
                data-vine-tendril
                data-tendril-y={Math.round(y56)}
                d={`M ${span.midX + 4} ${y56} C ${span.midX + 18} ${y56 - 18}, ${span.midX + 34} ${y56 - 6}, ${span.midX + 28} ${y56 + 10} C ${span.midX + 24} ${y56 + 19}, ${span.midX + 13} ${y56 + 16}, ${span.midX + 15} ${y56 + 6} C ${span.midX + 16} ${y56 + 1}, ${span.midX + 22} ${y56 + 1}, ${span.midX + 22} ${y56 + 6}`}
                stroke="#4ADE80"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />

              {/* Outer Left Spiral Curl Tendril */}
              <path
                data-vine-tendril
                data-tendril-y={Math.round(y72)}
                d={`M ${span.midX + 6} ${y72} C ${span.midX - 10} ${y72 - 6}, ${span.midX - 24} ${y72 + 8}, ${span.midX - 16} ${y72 + 20} C ${span.midX - 10} ${y72 + 27}, ${span.midX + 1} ${y72 + 23}, ${span.midX - 1} ${y72 + 15} C ${span.midX - 3} ${y72 + 10}, ${span.midX - 9} ${y72 + 11}, ${span.midX - 9} ${y72 + 16}`}
                stroke="#34D399"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />

              {/* Tiny 3-Bud Crown Above Right Spiral */}
              <g transform={`translate(${(span.midX + 24).toFixed(1)} ${(y56 - 15).toFixed(1)})`}>
                <g
                  data-vine-leaf
                  data-leaf-y={Math.round(y42 + 6)}
                  className="transform-gpu"
                >
                  <ellipse
                    cx="-6"
                    cy="-1"
                    rx="2.2"
                    ry="4"
                    transform="rotate(-25 -6 -1)"
                    fill={`url(#${leafGradId})`}
                  />
                  <ellipse
                    cx="1"
                    cy="-2"
                    rx="2.2"
                    ry="4"
                    transform="rotate(12 1 -2)"
                    fill={`url(#${leafGradId})`}
                  />
                  <ellipse
                    cx="7"
                    cy="3"
                    rx="2"
                    ry="3.6"
                    transform="rotate(48 7 3)"
                    fill={`url(#${leafGradId})`}
                  />
                </g>
              </g>

              {/* Lush Large Glowing Emerald Leaves */}
              <GlowingVineLeaf
                ax={span.midX + 10}
                ay={y25 + 6}
                angleDeg={-78}
                scale={0.86}
                gradId={leafGradId}
                yTrigger={y25}
              />
              <GlowingVineLeaf
                ax={span.midX + 2}
                ay={y42}
                angleDeg={-132}
                scale={1.12}
                gradId={leafGradId}
                yTrigger={y42}
              />
              <GlowingVineLeaf
                ax={span.midX + 6}
                ay={y42 + 4}
                angleDeg={-12}
                scale={0.96}
                gradId={leafGradId}
                yTrigger={y42}
              />
              <GlowingVineLeaf
                ax={span.midX + 1}
                ay={y56 + 12}
                angleDeg={-158}
                scale={1.15}
                gradId={leafGradId}
                yTrigger={y56}
              />
              <GlowingVineLeaf
                ax={span.midX + 18}
                ay={y84 - 4}
                angleDeg={-42}
                scale={1.18}
                gradId={leafGradId}
                yTrigger={y84}
              />

              {/* Twinkling Firefly Spores */}
              {[
                { x: 4, y: y42 + 6, r: 2.4, op: 0.92 },
                { x: 42, y: y25 + 14, r: 1.7, op: 0.8 },
                { x: 2, y: y56 + 18, r: 1.9, op: 0.85 },
                { x: 46, y: y56 + 6, r: 1.6, op: 0.8 },
                { x: 8, y: y72 + 16, r: 2.2, op: 0.88 },
                { x: 34, y: y84 + 10, r: 1.5, op: 0.75 },
              ].map((sp, i) => (
                <VineSparkleDot
                  key={i}
                  x={sp.x}
                  y={sp.y}
                  r={sp.r}
                  op={sp.op}
                />
              ))}
            </g>
          );
        })}

        {/* Trailing Bottom Root Tail Leaves + Bottom Spiral Curl + Firefly Spores */}
        <g>
          <path
            data-vine-tendril
            data-tendril-y={Math.round(geo.svgHeight - 36)}
            d={geo.tailPath}
            stroke="#34D399"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <GlowingVineLeaf
            ax={48}
            ay={geo.tailStartY + 34}
            angleDeg={-124}
            scale={0.82}
            gradId={leafGradId}
            yTrigger={geo.tailStartY + 30}
          />
          <GlowingVineLeaf
            ax={52}
            ay={geo.tailStartY + 38}
            angleDeg={-22}
            scale={0.72}
            gradId={leafGradId}
            yTrigger={geo.tailStartY + 36}
          />
          <GlowingVineLeaf
            ax={48}
            ay={geo.svgHeight - 36}
            angleDeg={-42}
            scale={0.84}
            gradId={leafGradId}
            yTrigger={geo.svgHeight - 40}
          />
          <GlowingVineLeaf
            ax={40}
            ay={geo.svgHeight - 26}
            angleDeg={-152}
            scale={0.62}
            gradId={leafGradId}
            yTrigger={geo.svgHeight - 30}
          />
          {[
            { x: 14, y: geo.tailStartY + 44, r: 2.2, op: 0.88 },
            { x: 24, y: geo.tailStartY + 80, r: 1.9, op: 0.82 },
            { x: 60, y: geo.svgHeight - 44, r: 1.6, op: 0.78 },
            { x: 18, y: geo.svgHeight - 20, r: 1.5, op: 0.72 },
          ].map((sp, i) => (
            <VineSparkleDot
              key={`tail-sp-${i}`}
              x={sp.x}
              y={sp.y}
              r={sp.r}
              op={sp.op}
            />
          ))}
        </g>

        </svg>
      </div>
      {children}
    </div>
  );
}
