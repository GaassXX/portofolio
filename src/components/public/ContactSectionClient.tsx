"use client";

import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitContactAction } from "@/actions/contact";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { FormBotanicalBackplate } from "@/components/ui/BotanicalDecor";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { localizeProfile } from "@/lib/i18n/translations";
import { formatWhatsAppUrl, getGoogleMapsUrl } from "@/lib/utils";
import type { Profile } from "@/types/database";

export function ContactSectionClient({
  profile: rawProfile,
}: {
  profile: Profile;
}) {
  const { locale, t } = useLanguage();
  const profile = localizeProfile(rawProfile, locale);
  const [copied, setCopied] = useState(false);
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    null
  );
  const formRef = useRef<HTMLFormElement | null>(null);

  const waUrl = formatWhatsAppUrl(profile.whatsapp);
  const mapsUrl = getGoogleMapsUrl(profile.location);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Column — Direct Channels */}
      <div className="space-y-4 lg:col-span-5">
        {/* Email with One-Click Copy */}
        <div className="moss-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>{t.contact.primaryEmail}</span>
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#081710] px-3 py-1 text-xs font-semibold text-[#F4FBF7] transition-transform duration-150 hover:border-emerald-400/50 active:scale-[0.96]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#4ADE80]"
                    strokeWidth={2}
                  />
                  <span className="text-emerald-300">{t.contact.copied}</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-[#4ADE80]"
                    strokeWidth={1.75}
                  />
                  <span>{t.contact.copy}</span>
                </>
              )}
            </button>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 block break-all text-base font-bold text-[#F4FBF7] hover:text-[#4ADE80]"
          >
            {profile.email}
          </a>
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="moss-card group flex touch-manipulation items-center justify-between rounded-2xl p-4 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15">
                  <SocialBrandIcon brand="whatsapp" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                    WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-[#F4FBF7]">
                    {t.contact.whatsappSubtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#6B8F7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
                strokeWidth={1.75}
              />
            </a>
          )}

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="moss-card group flex touch-manipulation items-center justify-between rounded-2xl p-4 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15">
                  <SocialBrandIcon brand="github" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                    GitHub
                  </p>
                  <p className="text-sm font-semibold text-[#F4FBF7]">
                    {t.contact.githubSubtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#6B8F7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
                strokeWidth={1.75}
              />
            </a>
          )}

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="moss-card group flex touch-manipulation items-center justify-between rounded-2xl p-4 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15">
                  <SocialBrandIcon brand="linkedin" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-[#F4FBF7]">
                    {t.contact.linkedinSubtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#6B8F7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
                strokeWidth={1.75}
              />
            </a>
          )}

          {profile.instagram && (
            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="moss-card group flex touch-manipulation items-center justify-between rounded-2xl p-4 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15">
                  <SocialBrandIcon brand="instagram" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                    Instagram
                  </p>
                  <p className="text-sm font-semibold text-[#F4FBF7]">
                    {t.contact.instagramSubtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#6B8F7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
                strokeWidth={1.75}
              />
            </a>
          )}
        </div>

        {/* Location & Response Time */}
        <div className="moss-card divide-y divide-emerald-500/15 rounded-2xl">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                  {t.contact.locationLabel}
                </p>
                <p className="text-sm font-semibold text-[#F4FBF7]">
                  {profile.location}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-[#6B8F7E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
              strokeWidth={1.75}
            />
          </a>

          <div className="flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-[#4ADE80]">
              <Clock className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B8F7E]">
                {t.contact.responseTimeLabel}
              </p>
              <p className="text-sm text-[#A7C4B5]">
                {t.contact.responseTimeValue}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column — Contact Form */}
      <div className="relative lg:col-span-7">
        <FormBotanicalBackplate idPrefix="contact-page-foliage" />
        <div className="moss-card relative z-10 rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/15 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80]">
                {t.contact.formEyebrow}
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#F4FBF7]">
                {t.contact.formHeading}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
              <span>{profile.availability}</span>
            </span>
          </div>

          <form ref={formRef} action={formAction} className="space-y-5">
            <input type="hidden" name="locale" value={locale} />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold text-[#D1FAE5]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-xl border border-emerald-500/20 bg-[#081710]/90 px-4 py-3 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold text-[#D1FAE5]"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-xl border border-emerald-500/20 bg-[#081710]/90 px-4 py-3 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold text-[#D1FAE5]"
              >
                {t.contact.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                placeholder={t.contact.subjectPlaceholder}
                className="w-full rounded-xl border border-emerald-500/20 bg-[#081710]/90 px-4 py-3 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold text-[#D1FAE5]"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={6}
                placeholder={t.contact.messagePlaceholder}
                className="w-full resize-y rounded-xl border border-emerald-500/20 bg-[#081710]/90 px-4 py-3 text-sm text-[#F4FBF7] placeholder:text-[#6B8F7E] focus:border-[#34D399] focus:outline-none"
              />
            </div>

            {state && (
              <div
                role="status"
                className={
                  state.success
                    ? "space-y-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200"
                    : "rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                }
              >
                <p>{state.message}</p>
                {state.success && state.data?.mode === "direct-handoff" && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {state.data.mailtoUrl && (
                      <a
                        href={state.data.mailtoUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#051B11] transition-colors hover:bg-[#34D399]"
                      >
                        <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{t.contact.openEmailApp}</span>
                      </a>
                    )}
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                      >
                        <SocialBrandIcon
                          brand="whatsapp"
                          className="h-3.5 w-3.5"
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
              className="inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#22C55E] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:from-[#22C55E] hover:to-[#34D399] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  <span>{t.contact.sending}</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.contact.sendMessage}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
