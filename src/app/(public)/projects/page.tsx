import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/public/LocalizedPageHeader";
import { ProjectsArchiveClient } from "@/components/public/ProjectsArchiveClient";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import { getAllProjects } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Complete archive of full-stack applications, system architecture case studies, and final engineering projects.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-36">
      <SectionLeafAccents variant="monstera-fern" />
      <div className="relative mx-auto max-w-7xl px-6">
        <LocalizedPageHeader variant="projects" />
        <ProjectsArchiveClient projects={projects} />
      </div>
    </section>
  );
}
