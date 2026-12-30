import type { Metadata } from "next";
import { ContactSectionClient } from "@/components/public/ContactSectionClient";
import { LocalizedPageHeader } from "@/components/public/LocalizedPageHeader";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import { getPublicProfile } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Direct contact channels, email copy, location reference, and inquiry form.",
};

export default async function ContactPage() {
  const profile = await getPublicProfile();

  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-36">
      <SectionLeafAccents variant="contact" />
      <div className="relative mx-auto max-w-7xl px-6">
        <LocalizedPageHeader variant="contact" />
        <ContactSectionClient profile={profile} />
      </div>
    </section>
  );
}
