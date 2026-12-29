"use server";

import { revalidatePath, updateTag } from "next/cache";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import type { ActionResult, SkillPercentage } from "@/types/database";

export interface ProfilePayload {
  id?: string;
  name: string;
  tagline: string;
  bio: string;
  about_detail: string;
  photo_url: string | null;
  cv_url: string | null;
  email: string;
  github: string | null;
  linkedin: string | null;
  whatsapp: string | null;
  instagram: string | null;
  location: string;
  years_experience: number;
  total_projects: number;
  availability: string;
  skills: string[];
  skill_percentages: SkillPercentage[];
}

export async function updateProfileAction(
  payload: ProfilePayload
): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const name = payload.name.trim();
  const email = payload.email.trim();
  if (!name) {
    return { success: false, message: "Nama profil wajib diisi." };
  }
  if (!email) {
    return { success: false, message: "Email kontak wajib diisi." };
  }

  const cleanedSkills = payload.skills
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const cleanedPercentages = payload.skill_percentages
    .map((item) => ({
      name: item.name.trim(),
      percentage: Math.max(
        0,
        Math.min(100, Math.round(Number(item.percentage) || 0))
      ),
    }))
    .filter((item) => item.name.length > 0);

  const store = await readPortfolioStore();
  store.profile = {
    id: store.profile.id || "profile-local-01",
    name,
    tagline: payload.tagline.trim(),
    bio: payload.bio.trim(),
    about_detail: payload.about_detail.trim(),
    photo_url: payload.photo_url?.trim() || null,
    cv_url: payload.cv_url?.trim() || null,
    email,
    github: payload.github?.trim() || null,
    linkedin: payload.linkedin?.trim() || null,
    whatsapp: payload.whatsapp?.trim() || null,
    instagram: payload.instagram?.trim() || null,
    location: payload.location.trim() || "Tangerang, Indonesia",
    years_experience: Math.max(
      0,
      Math.round(Number(payload.years_experience) || 0)
    ),
    total_projects: Math.max(
      0,
      Math.round(Number(payload.total_projects) || 0)
    ),
    availability: payload.availability.trim() || "Available for work",
    skills: cleanedSkills,
    skill_percentages: cleanedPercentages,
    updated_at: new Date().toISOString(),
  };

  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("profile");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: "Profil tersimpan ke src/data/portfolio.json & halaman publik diperbarui.",
  };
}
