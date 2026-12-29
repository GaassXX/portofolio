import type { Metadata } from "next";
import { ExperienceFilterList } from "@/components/public/ExperienceFilterList";
import { LocalizedPageHeader } from "@/components/public/LocalizedPageHeader";
import { getAllExperiences } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Chronological engineering experience, industry internships, and academic leadership timeline.",
};

export default async function ExperiencePage() {
  const experiences = await getAllExperiences();

  return (
    <div className="pt-32 pb-24 lg:pt-36">
      <div className="mx-auto max-w-5xl px-6">
        <LocalizedPageHeader variant="experience" />
        <ExperienceFilterList experiences={experiences} />
      </div>
    </div>
  );
}
