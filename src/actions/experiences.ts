"use server";

import crypto from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import type { ActionResult, Experience, ExperienceCategory } from "@/types/database";

export interface ExperiencePayload {
  id?: string;
  title: string;
  company: string;
  period: string;
  category: ExperienceCategory;
  description: string;
  sort_order: number;
}

export async function saveExperienceAction(
  payload: ExperiencePayload
): Promise<ActionResult<Experience>> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const title = payload.title.trim();
  const company = payload.company.trim();
  const period = payload.period.trim();

  if (!title || !company || !period) {
    return {
      success: false,
      message: "Posisi/judul, institusi/perusahaan, dan periode wajib diisi.",
    };
  }

  const store = await readPortfolioStore();
  const recordFields = {
    title,
    company,
    period,
    category: (payload.category === "academic"
      ? "academic"
      : "work") as ExperienceCategory,
    description: payload.description.trim(),
    sort_order: Math.max(0, Math.round(Number(payload.sort_order) || 0)),
  };

  let saved: Experience;

  if (payload.id) {
    const idx = store.experiences.findIndex((e) => e.id === payload.id);
    if (idx === -1) {
      return { success: false, message: "Riwayat pengalaman tidak ditemukan." };
    }
    saved = {
      ...store.experiences[idx],
      ...recordFields,
    };
    store.experiences[idx] = saved;
  } else {
    saved = {
      id: `exp-${crypto.randomUUID()}`,
      ...recordFields,
      created_at: new Date().toISOString(),
    };
    store.experiences.push(saved);
  }

  store.experiences.sort((a, b) => a.sort_order - b.sort_order);
  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("experiences");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: payload.id
      ? "Riwayat pengalaman berhasil diperbarui."
      : "Riwayat pengalaman baru berhasil ditambahkan.",
    data: saved,
  };
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses hapus ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const nextExperiences = store.experiences.filter((e) => e.id !== id);
  if (nextExperiences.length === store.experiences.length) {
    return { success: false, message: "Riwayat pengalaman tidak ditemukan." };
  }

  store.experiences = nextExperiences;
  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("experiences");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: "Riwayat pengalaman berhasil dihapus.",
  };
}

export async function reorderExperienceAction(
  id: string,
  sortOrder: number
): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const target = store.experiences.find((e) => e.id === id);
  if (!target) {
    return { success: false, message: "Riwayat pengalaman tidak ditemukan." };
  }

  target.sort_order = Math.max(0, Math.round(sortOrder));
  store.experiences.sort((a, b) => a.sort_order - b.sort_order);
  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("experiences");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: "Urutan berhasil diperbarui.",
  };
}
