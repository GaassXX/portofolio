import { HeroSection } from "@/components/public/HeroSection";
import { HomeSectionsClient } from "@/components/public/HomeSectionsClient";
import { TechMarquee } from "@/components/public/TechMarquee";
import {
  getAllExperiences,
  getFeaturedProjects,
  getPublicProfile,
} from "@/lib/data/portfolio";

export default async function HomePage() {
  const [profile, featuredProjects, experiences] = await Promise.all([
    getPublicProfile(),
    getFeaturedProjects(3),
    getAllExperiences(),
  ]);

  return (
    <>
      <HeroSection profile={profile} />
      <TechMarquee skills={profile.skills} />
      <HomeSectionsClient
        featuredProjects={featuredProjects}
        experiences={experiences}
      />
    </>
  );
}
