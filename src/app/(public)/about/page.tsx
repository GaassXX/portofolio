import type { Metadata } from "next";
import { AboutPageClient } from "@/components/public/AboutPageClient";
import { getPublicProfile } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering background, technical proficiency metrics, core technology stack, and curriculum vitae.",
};

export default async function AboutPage() {
  const profile = await getPublicProfile();

  return <AboutPageClient profile={profile} />;
}
