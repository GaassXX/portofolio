"use client";

import { ArrowRight, Leaf, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitContactAction } from "@/actions/contact";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  FormBotanicalBackplate,
  SectionLeafAccents,
} from "@/components/ui/BotanicalDecor";
import {
  SocialBrandIcon,
  type SocialBrand,
} from "@/components/ui/SocialBrandIcon";

export interface FooterSocialItem {
  label: string;
  href: string;
  brand: SocialBrand;
}

export function FooterClient({
  name,
  email,
  location,
  availability,
  waUrl,
  year,
  socials,
}: {
  name: string;
  email: string;
  location: string;
  availability: string;
  waUrl: string | null;
  year: number;
  socials: FooterSocialItem[];
}) {
  const pathname = usePathname();
  const { locale, t } = useLanguage();
  const [currentYear, setCurrentYear] = useState(year);
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    null
  );
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const copyrightYears =
    currentYear > 2026 ? `2026–${currentYear}` : "2026";

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  const isContactPage = pathname === "/contact";
  const localizedAvailability =
    locale === "id" && availability === "Available for work"
      ? "Tersedia untuk Bekerja"
      : availability;

  return (
    <footer className="relative overflow-hidden border-t border-emerald-500/15 bg-[#07150F]/72">
      <SectionLeafAccents variant="contact" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        {/* Biophilic Split Collaboration CTA + Quick Form Card (hidden on /contact to avoid duplicate forms) */}
        {!isContactPage && (
          <Reveal
            y={20}
            className="moss-card relative mb-12 overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#22C55E]/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#10B981]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Column: Heading, Description, Dual Pills & Availability */}
              <div className="lg:col-span-7">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="h-[2px] w-6 bg-[#4ADE80]" />
                  <Leaf
                    className="h-3.5 w-3.5 text-[#4ADE80]"
                    strokeWidth={2}
                  />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                    {t.footer.eyebrow}
                  </span>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#F4FBF7] sm:text-4xl">
                  {locale === "id" ? (
                    <>
                      Mari Bangun{" "}
                      <span className="text-[#4ADE80]">
                        Perangkat Lunak Andal
                      </span>{" "}
                      Bersama
                    </>
                  ) : (
                    <>
                      Let&apos;s Build{" "}
                      <span className="text-[#4ADE80]">Reliable Software</span>{" "}
                      Together
                    </>
                  )}
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7C4B5]">
                  {t.footer.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96]"
                  >
                    <span>{t.footer.sendMessage}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex touch-manipulation items-center gap-2 rounded-full border border-emerald-500/25 bg-[#0C2117]/80 px-5 py-3.5 text-sm font-medium text-[#ECFDF5] transition-transform duration-150 hover:border-emerald-400/50 active:scale-[0.96]"
                  >
                    <Mail
                      className="h-4 w-4 text-[#4ADE80]"
                      strokeWidth={1.75}
                    />
                    <span className="break-all">{email}</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#A7C4B5]">
                  <span className="h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
                  <span className="font-semibold text-[#ECFDF5]">
                    {localizedAvailability}
                  </span>
                  <span className="text-[#6B8F7E]">&bull;</span>
                  <span>{location}</span>
                </div>
              </div>

              {/* Right Column: Quick Inquiry Glass Form (Name, Email, Message) */}
              <div className="relative lg:col-span-5">
                <FormBotanicalBackplate idPrefix="footer-form-foliage" />
                <form
                  ref={formRef}
                  action={formAction}
                  className="relative z-10 space-y-4 rounded-2xl border border-emerald-500/20 bg-[#0A1C13]/88 p-6 backdrop-blur-md"
                >
                  <input type="hidden" name="locale" value={locale} />
                  <input
                    type="hidden"
                    name="subject"
                    value={
                      locale === "id"
                        ? "Kolaborasi Proyek via Portofolio"
                        : "Project Collaboration Inquiry"
                    }
                  />

                  <div>
                    <label
                      htmlFor="footer-contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[#D1FAE5]"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="footer-contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full rounded-xl border border-emerald-500/20 bg-[#0E261B]/90 px-3.5 py-2.5 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="footer-contact-email"
                      className="mb-1.5 block text-xs font-semibold text-[#D1FAE5]"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="footer-contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full rounded-xl border border-emerald-500/20 bg-[#0E261B]/90 px-3.5 py-2.5 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="footer-contact-message"
                      className="mb-1.5 block text-xs font-semibold text-[#D1FAE5]"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="footer-contact-message"
                      name="message"
                      required
                      minLength={10}
                      rows={3}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-emerald-500/20 bg-[#0E261B]/90 px-3.5 py-2.5 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
                    />
                  </div>

                  {state && (
                    <div
                      role="status"
                      className={
                        state.success
                          ? "space-y-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
                          : "rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
                      }
                    >
                      <p>{state.message}</p>
                      {state.success &&
                        state.data?.mode === "direct-handoff" && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {state.data.mailtoUrl && (
                              <a
                                href={state.data.mailtoUrl}
                                className="inline-flex items-center gap-1 rounded-full bg-[#10B981] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#34D399]"
                              >
                                <Mail className="h-3 w-3" strokeWidth={1.75} />
                                <span>{t.contact.openEmailApp}</span>
                              </a>
                            )}
                            {waUrl && (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                              >
                                <SocialBrandIcon
                                  brand="whatsapp"
                                  className="h-3 w-3"
                                />
                                <span>{t.contact.chatWhatsApp}</span>
                              </a>
                            )}
                          </div>
                        )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isPending}
                    className="group inline-flex touch-manipulation items-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isPending ? (
                      <>
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin"
                          strokeWidth={2}
                        />
                        <span>{t.contact.sending}</span>
                      </>
                    ) : (
                      <>
                        <span>{t.contact.sendMessage}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          strokeWidth={2}
                        />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        )}

        {/* Bottom Row: 4 Social Buttons on Left + Copyright on Right */}
        <div
          className={
            isContactPage
              ? "flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
              : "flex flex-col items-start justify-between gap-6 border-t border-emerald-500/15 pt-8 md:flex-row md:items-center"
          }
        >
          <div className="flex items-center gap-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
                className="group flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-emerald-500/20 bg-[#0C2117]/80 transition-transform duration-150 hover:border-emerald-400/50 hover:bg-emerald-500/15 active:scale-[0.96]"
              >
                <SocialBrandIcon brand={item.brand} />
              </a>
            ))}
          </div>

          <p className="text-xs text-[#6B8F7E]">
            &copy; {copyrightYears} {name}. {t.footer.rightsReserved}
          </p>
        </div>

        {/* Built With Tech Stack Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-emerald-500/10 pt-5 sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-medium tracking-wide text-[#6B8F7E]">
              {locale === "id" ? "Dibangun menggunakan" : "Built with"}
            </span>
            {[
              {
                name: "Next.js",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-3 w-3 fill-current"
                  >
                    <path d="M12 2a10 10 0 1 0 7.75 16.32L9.9 7.8v7.7H8.4V6.5h1.85l10.17 10.9A10 10 0 0 0 12 2Zm2.3 10.2V6.5h1.5v7.4l-1.5-1.7Z" />
                  </svg>
                ),
              },
              {
                name: "Tailwind CSS",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-3 w-3 fill-current text-[#38BDF8]"
                  >
                    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
                  </svg>
                ),
              },
              {
                name: "GSAP",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-3 w-3 fill-none stroke-[#4ADE80]"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 17c3.5-9 6.5-11 9-4 1.5 4.2 3.5 3.5 7-6" />
                  </svg>
                ),
              },
              {
                name: "Vercel",
                icon: (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-2.5 w-2.5 fill-current"
                  >
                    <path d="M12 4 22 20H2L12 4Z" />
                  </svg>
                ),
              },
            ].map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-[#0C2117]/65 px-2.5 py-0.5 text-[11px] font-medium text-[#A7C4B5] transition-colors hover:border-emerald-400/35 hover:text-[#ECFDF5]"
              >
                {tech.icon}
                <span>{tech.name}</span>
              </span>
            ))}
          </div>

          <span className="hidden font-mono text-[10px] tracking-wider text-[#6B8F7E]/75 sm:inline">
            Biophilic Forest Edition
          </span>
        </div>
      </div>
    </footer>
  );
}
