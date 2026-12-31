import { cacheLife, cacheTag } from "next/cache";
import { readPortfolioStore } from "@/lib/data/store";
import type {
  Certificate,
  Experience,
  Profile,
  Project,
} from "@/types/database";

export async function getProfile(): Promise<Profile> {
  "use cache";
  cacheTag("portfolio", "profile");
  cacheLife("hours");

  const store = await readPortfolioStore();
  return store.profile;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("portfolio", "projects");
  cacheLife("hours");

  const store = await readPortfolioStore();
  return [...store.projects].sort((a, b) => {
    if (a.is_featured !== b.is_featured) {
      return a.is_featured ? -1 : 1;
    }
    return b.created_at.localeCompare(a.created_at);
  });
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  "use cache";
  cacheTag("portfolio", "projects");
  cacheLife("hours");

  const store = await readPortfolioStore();
  const featured = store.projects
    .filter((p) => p.is_featured)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

  if (featured.length > 0) {
    return featured.slice(0, limit);
  }
  return store.projects.slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("portfolio", "projects", `project:${slug}`);
  cacheLife("hours");

  const store = await readPortfolioStore();
  return store.projects.find((p) => p.slug === slug) ?? null;
}

export async function getAllProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("portfolio", "projects");
  cacheLife("hours");

  const store = await readPortfolioStore();
  return store.projects.map((p) => p.slug).filter(Boolean);
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheTag("portfolio", "experiences");
  cacheLife("hours");

  const store = await readPortfolioStore();
  return [...store.experiences].sort((a, b) => {
    if (a.sort_order !== b.sort_order) {
      return a.sort_order - b.sort_order;
    }
    return b.created_at.localeCompare(a.created_at);
  });
}

export async function getCertificates(): Promise<Certificate[]> {
  "use cache";
  cacheTag("portfolio", "certificates");
  cacheLife("hours");

  const store = await readPortfolioStore();
  return [...store.certificates];
}
