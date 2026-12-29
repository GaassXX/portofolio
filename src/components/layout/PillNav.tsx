"use client";

import { Download, Leaf, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function PillNav({
  monogram,
  cvUrl,
}: {
  monogram: string;
  cvUrl: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.skills, href: "/#skills" },
    { label: t.nav.experience, href: "/experience" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-500/15 bg-[#07150F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Left: Bold White Monogram Logo RB with small green Leaf sprout on top-right */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group relative inline-flex items-start text-2xl font-extrabold tracking-tight text-white transition-colors hover:text-[#4ADE80]"
        >
          <span>{monogram}</span>
          <Leaf
            aria-hidden="true"
            className="-mt-1 ml-0.5 h-3.5 w-3.5 text-[#4ADE80] transition-transform duration-200 group-hover:rotate-12"
            strokeWidth={2.2}
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-b-2 border-[#10B981] text-white"
                    : "border-b-2 border-transparent text-[#9FB8AD] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: EN/ID Switcher + Download CV Capsule (No Admin button) */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />

          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-300/40 bg-[#ECFDF5] px-5 py-2.5 text-sm font-bold text-[#062016] shadow-md shadow-emerald-950/40 transition-transform duration-150 hover:bg-white active:scale-[0.96]"
            >
              <span>{t.nav.downloadCv}</span>
              <Download className="h-4 w-4 text-[#065F46]" strokeWidth={2} />
            </a>
          ) : (
            <Link
              href="/about"
              className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-300/40 bg-[#ECFDF5] px-5 py-2.5 text-sm font-bold text-[#062016] shadow-md shadow-emerald-950/40 transition-transform duration-150 hover:bg-white active:scale-[0.96]"
            >
              <span>{t.nav.downloadCv}</span>
              <Download className="h-4 w-4 text-[#065F46]" strokeWidth={2} />
            </Link>
          )}
        </div>

        {/* Mobile Controls: Compact EN/ID Switcher + Menu Trigger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            aria-label={t.nav.toggleMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117] text-[#F4FBF7] transition-transform duration-150 active:scale-[0.96]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-emerald-500/15 bg-[#07150F]/98 px-6 py-5 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "touch-manipulation rounded-xl px-4 py-2.5 text-sm font-medium transition-transform duration-150 active:scale-[0.98]",
                    active
                      ? "border border-emerald-500/35 bg-emerald-500/15 text-white"
                      : "text-[#9FB8AD] hover:bg-emerald-500/[0.06] hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-emerald-500/15 pt-4">
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full border border-emerald-300/40 bg-[#ECFDF5] px-4 py-2.5 text-sm font-bold text-[#062016] transition-transform duration-150 active:scale-[0.96]"
              >
                <span>{t.nav.downloadCv}</span>
                <Download className="h-4 w-4 text-[#065F46]" strokeWidth={2} />
              </a>
            ) : (
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full border border-emerald-300/40 bg-[#ECFDF5] px-4 py-2.5 text-sm font-bold text-[#062016] transition-transform duration-150 active:scale-[0.96]"
              >
                <span>{t.nav.downloadCv}</span>
                <Download className="h-4 w-4 text-[#065F46]" strokeWidth={2} />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
