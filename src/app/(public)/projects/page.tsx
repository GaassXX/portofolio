import type { Metadata } from "next";
import { PortfolioSection } from "@/components/public/PortfolioSection";
import { SectionLeafAccents } from "@/components/ui/BotanicalDecor";
import { getAllCertificates, getAllProjects } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Complete archive of full-stack applications, system architecture case studies, and verified certificates.",
};

export default async function ProjectsPage() {
  const [projects, certificates] = await Promise.all([
    getAllProjects(),
    getAllCertificates(),
  ]);

  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-36">
      <SectionLeafAccents variant="monstera-fern" />
      <PortfolioSection
        projects={projects}
        certificates={certificates}
        standalone
      />
    </section>
  );
}
