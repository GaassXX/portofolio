"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HeroMotionScope } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  MonogramFernBackdrop,
  SectionLeafAccents,
} from "@/components/ui/BotanicalDecor";
import {
  SocialBrandIcon,
  type SocialBrand,
} from "@/components/ui/SocialBrandIcon";
import { localizeProfile } from "@/lib/i18n/translations";
import { formatWhatsAppUrl, getInitials } from "@/lib/utils";
import type { Profile } from "@/types/database";

gsap.registerPlugin(ScrollTrigger);

function splitDisplayName(fullName: string): {
  firstPart: string;
  lastPart: string;
} {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) {
    return { firstPart: parts[0] || "Rizqi Bagas", lastPart: "Wicaksono" };
  }
  return {
    firstPart: parts.slice(0, -1).join(" "),
    lastPart: parts[parts.length - 1],
  };
}

function splitRoleTagline(tagline: string): {
  primary: string;
  secondary: string;
} {
  const clean = tagline.trim();
  if (clean.includes("|")) {
    const [left, ...rest] = clean.split("|");
    return {
      primary: left.trim() || "Full Stack Developer",
      secondary: rest.join("|").trim() || "Informatics Student",
    };
  }
  if (clean.includes("&")) {
    const [left, ...rest] = clean.split("&");
    return {
      primary: left.trim() || "Full Stack Developer",
      secondary: rest.join("&").trim() || "Informatics Student",
    };
  }
  return {
    primary: clean || "Full Stack Developer",
    secondary: "Informatics Student",
  };
}

export function HeroSection({ profile: rawProfile }: { profile: Profile }) {
  const { locale, t } = useLanguage();
  const profile = localizeProfile(rawProfile, locale);

  const portraitTriggerRef = useRef<HTMLDivElement | null>(null);
  const portraitEntranceRef = useRef<HTMLDivElement | null>(null);
  const portraitStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const triggerEl = portraitTriggerRef.current;
    const entranceEl = portraitEntranceRef.current;
    const stageEl = portraitStageRef.current;
    if (!triggerEl || !entranceEl || !stageEl) return;

    const prefersReduced =
      document.documentElement.dataset.motion === "reduced";

    if (prefersReduced) {
      gsap.set([entranceEl, stageEl], { clearProps: "transform,opacity" });
      return;
    }

    const mm = gsap.matchMedia();

    // Mobile & stacked viewports (< 1024px): photo sits below intro text.
    // Scroll-linked reversible enter (opacity 0, scale 0.9, y 40 -> opacity 1, scale 1, y 0)
    // and smooth exit when scrolling past (opacity 0, scale 0.92, y -30).
    mm.add("(max-width: 1023px)", () => {
      gsap.set(entranceEl, { clearProps: "transform,opacity" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: "top 86%",
          end: "bottom 12%",
          scrub: true,
        },
      });

      tl.fromTo(
        stageEl,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.38,
        }
      )
        .to(stageEl, {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: "none",
          duration: 0.26,
        })
        .to(stageEl, {
          opacity: 0,
          scale: 0.92,
          y: -30,
          ease: "power2.in",
          duration: 0.36,
        });
    });

    // Desktop (>= 1024px): photo is visible above the fold alongside intro & about,
    // enters smoothly from (opacity 0, scale 0.9, y 40) -> (opacity 1, scale 1, y 0),
    // and reversibly shrinks/rises/fades out (opacity 0, scale 0.92, y -30) on scroll down.
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        entranceEl,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.88,
          delay: 0.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        stageEl,
        { opacity: 1, scale: 1, y: 0 },
        {
          opacity: 0,
          scale: 0.92,
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 80px",
            end: "bottom 14%",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const { firstPart, lastPart } = splitDisplayName(profile.name);
  const { primary: roleLeft, secondary: roleRight } = splitRoleTagline(
    profile.tagline
  );
  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const initials = getInitials(profile.name);

  const aboutSummary =
    profile.about_detail
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean)[0] || profile.bio;

  const socialLinks: Array<{
    label: string;
    href: string;
    brand: SocialBrand;
  }> = [
    {
      label: "GitHub",
      href: profile.github || "https://github.com",
      brand: "github",
    },
    {
      label: "LinkedIn",
      href: profile.linkedin || "https://linkedin.com",
      brand: "linkedin",
    },
    {
      label: "Instagram",
      href: profile.instagram || "https://instagram.com",
      brand: "instagram",
    },
    {
      label: "WhatsApp",
      href: waUrl || "/contact",
      brand: "whatsapp",
    },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-0 sm:pt-32 lg:pt-36">
      {/* Swaying Tropical Leaf Silhouettes in Hero Corners */}
      <SectionLeafAccents variant="hero" />

      {/* Subtle Organic Center Grid */}
      <div
        aria-hidden="true"
        className="hero-center-grid pointer-events-none absolute inset-x-0 top-16 bottom-0 mx-auto max-w-5xl"
      />

      {/* Soft Sunlight Canopy Glow Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-6 h-80 w-80 rounded-full bg-[#4ADE80]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-4 h-[520px] w-28 rotate-[26deg] bg-gradient-to-b from-transparent via-[#22C55E]/12 to-transparent blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <HeroMotionScope className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (4 cols): Leaf Badge, Split Name (White + Forest Green), Role, Bio, CTAs, Socials */}
          <div className="pb-6 lg:col-span-4 lg:self-center lg:pb-14">
            <div className="hero-left-stagger inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-[#0F291E]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#4ADE80]">
              <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
              <span>{t.hero.greeting}</span>
            </div>

            <h1 className="hero-left-stagger mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              <span className="block text-white">{firstPart}</span>
              <span className="block text-[#4ADE80]">{lastPart}</span>
            </h1>

            <p className="hero-left-stagger mt-4 text-base font-semibold sm:text-lg">
              <span className="text-white">{roleLeft}</span>
              <span className="mx-2 text-[#6B8F7E]">|</span>
              <span className="text-[#34D399]">{roleRight}</span>
            </p>

            <p className="hero-left-stagger mt-4 text-sm leading-relaxed text-[#A7C4B5]">
              {profile.bio}
            </p>

            {/* Dual CTA Capsules */}
            <div className="hero-left-stagger mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96]"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0C2117]/80 px-5 py-3 text-sm font-semibold text-[#F4FBF7] transition-transform duration-150 hover:border-emerald-400/50 hover:bg-[#123123] active:scale-[0.96]"
              >
                <span>{t.hero.contactMe}</span>
                <Mail className="h-4 w-4 text-[#4ADE80]" strokeWidth={1.75} />
              </Link>
            </div>

            {/* 4 Round Social Buttons */}
            <div className="hero-left-stagger mt-7 flex items-center gap-3">
              {socialLinks.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="group flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117]/85 transition-transform duration-150 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 active:scale-[0.96]"
                  >
                    <SocialBrandIcon brand={item.brand} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* CENTER COLUMN (4 cols): Deep Emerald Geometric RB Monogram + Botanical Fern + Cutout Portrait */}
          <div
            ref={portraitTriggerRef}
            className="relative mx-auto flex w-full max-w-md items-end justify-center self-end lg:col-span-4"
          >
            <div
              ref={portraitEntranceRef}
              className="relative flex h-[460px] w-full items-end justify-center will-change-[transform,opacity] lg:h-[520px]"
            >
              <div
                ref={portraitStageRef}
                className="relative flex h-full w-full origin-center items-end justify-center will-change-[transform,opacity] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
              >
                {/* Multi-Pinna Swaying Fern Fronds Behind Emerald Monogram */}
                <MonogramFernBackdrop className="absolute bottom-4 left-1/2 h-[410px] w-[390px] -translate-x-1/2 lg:h-[460px] lg:w-[430px]" />

                {/* Solid Deep Forest Emerald Monogram Backdrop (#1B4D3E) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute bottom-0 left-1/2 h-[390px] w-[330px] -translate-x-1/2 drop-shadow-[0_18px_38px_rgba(6,24,16,0.65)] lg:h-[440px] lg:w-[370px]"
                >
                  <defs>
                    <linearGradient
                      id="heroEmeraldMonogram"
                      x1="60"
                      y1="20"
                      x2="310"
                      y2="440"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#266B54" />
                      <stop offset="55%" stopColor="#1B4D3E" />
                      <stop offset="100%" stopColor="#123529" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M52 440V148C52 84 104 32 168 32H214C276 32 322 76 322 134C322 174 299 208 264 224C304 240 330 278 330 324V440H236V328C236 296 212 274 180 274H146V440H52ZM146 196H196C220 196 236 180 236 156C236 132 220 116 196 116H146V196Z"
                    fill="url(#heroEmeraldMonogram)"
                  />
                </svg>

                {/* Full-Height Bottom-Aligned Cutout Portrait */}
                {profile.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photo_url}
                    alt={profile.name}
                    className="hero-portrait-float relative z-10 h-[460px] w-auto object-contain object-bottom lg:h-[520px]"
                  />
                ) : (
                  <div className="hero-portrait-float relative z-10 flex h-full w-full items-center justify-center pb-10">
                    <span className="select-none text-8xl font-extrabold tracking-tighter text-white/90 drop-shadow-[0_12px_32px_rgba(8,23,16,0.55)] lg:text-9xl">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (4 cols): About Me Summary + Moss Info Card + Clean 3-Col Stats */}
          <div className="space-y-5 pb-10 lg:col-span-4 lg:self-center lg:pb-14">
            <div className="hero-right-slide flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#4ADE80]" />
              <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.hero.aboutEyebrow}
              </span>
            </div>

            <h2 className="hero-right-slide text-2xl font-extrabold leading-snug tracking-tight text-white">
              {t.hero.aboutHeading}
            </h2>

            <p className="hero-right-slide line-clamp-4 text-sm leading-relaxed text-[#A7C4B5]">
              {aboutSummary}
            </p>

            {/* Moss-Glass Info Box (3 Rows) */}
            <div className="hero-right-slide moss-card space-y-3 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F4FBF7]">
                    Universitas Esa Unggul
                  </p>
                  <p className="text-xs text-[#6B8F7E]">{t.hero.major}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-emerald-500/10 pt-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <p className="truncate text-xs font-medium text-[#A7C4B5]">
                  {profile.location}
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-emerald-500/10 pt-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate text-xs font-medium text-[#A7C4B5] transition-colors hover:text-white"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            {/* Clean Borderless 3-Column Stats */}
            <div className="hero-right-slide grid grid-cols-3 gap-4 pt-2">
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-white">
                  {String(profile.years_experience).padStart(2, "0")}+
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#6B8F7E]">
                  {t.hero.yearsLearning}
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold tracking-tight text-[#4ADE80]">
                  {String(profile.total_projects).padStart(2, "0")}+
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#6B8F7E]">
                  {t.hero.projects}
                </p>
              </div>

              <div>
                <p className="text-2xl font-extrabold tracking-tight text-white">
                  100%
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#6B8F7E]">
                  {t.hero.passion}
                </p>
              </div>
            </div>
          </div>
        </HeroMotionScope>
      </div>
    </section>
  );
}
