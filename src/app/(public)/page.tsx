import { HeroSection } from "@/components/public/HeroSection";
import { HomeSectionsClient } from "@/components/public/HomeSectionsClient";
import { TechMarquee } from "@/components/public/TechMarquee";
import {
  getAllCertificates,
  getAllExperiences,
  getAllProjects,
  getPublicProfile,
} from "@/lib/data/portfolio";

export default async function HomePage() {
  const [profile, projects, certificates, experiences] = await Promise.all([
    getPublicProfile(),
    getAllProjects(),
    getAllCertificates(),
    getAllExperiences(),
  ]);

  return (
    <>
      <HeroSection profile={profile} />
      <TechMarquee skills={profile.skills} />
      <HomeSectionsClient
        projects={projects}
        certificates={certificates}
        experiences={experiences}
      />
    </>
  );
}
