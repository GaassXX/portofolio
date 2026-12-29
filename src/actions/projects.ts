"use server";

import crypto from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import { slugify } from "@/lib/utils";
import type { ActionResult, Project, ProjectStatus } from "@/types/database";

export interface ProjectPayload {
  id?: string;
  title: string;
  slug: string;
  description: string;
  problem_analysis: string;
  solution: string;
  features: string[];
  tech_stack: string[];
  thumbnail_url: string | null;
  flowchart_url: string | null;
  erd_diagram_url: string | null;
  use_case_url: string | null;
  document_url: string | null;
  github_url: string | null;
  demo_url: string | null;
  status: ProjectStatus;
  progress: number;
  is_final_project: boolean;
  is_featured: boolean;
}

export async function saveProjectAction(
  payload: ProjectPayload
): Promise<ActionResult<Project>> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const title = payload.title.trim();
  const slug = slugify(payload.slug.trim() || title);

  if (!title) {
    return { success: false, message: "Judul proyek wajib diisi." };
  }
  if (!slug) {
    return { success: false, message: "Slug proyek tidak valid." };
  }

  const validStatus: ProjectStatus =
    payload.status === "completed" ||
    payload.status === "in_progress" ||
    payload.status === "planning"
      ? payload.status
      : "planning";

  const store = await readPortfolioStore();

  const duplicateSlug = store.projects.find(
    (p) => p.slug === slug && p.id !== payload.id
  );
  if (duplicateSlug) {
    return {
      success: false,
      message: `Slug "${slug}" sudah dipakai oleh proyek lain.`,
    };
  }

  const baseFields = {
    title,
    slug,
    description: payload.description.trim(),
    problem_analysis: payload.problem_analysis.trim(),
    solution: payload.solution.trim(),
    features: payload.features.map((f) => f.trim()).filter(Boolean),
    tech_stack: payload.tech_stack.map((t) => t.trim()).filter(Boolean),
    thumbnail_url: payload.thumbnail_url?.trim() || null,
    flowchart_url: payload.flowchart_url?.trim() || null,
    erd_diagram_url: payload.erd_diagram_url?.trim() || null,
    use_case_url: payload.use_case_url?.trim() || null,
    document_url: payload.document_url?.trim() || null,
    github_url: payload.github_url?.trim() || null,
    demo_url: payload.demo_url?.trim() || null,
    status: validStatus,
    progress: Math.max(
      0,
      Math.min(100, Math.round(Number(payload.progress) || 0))
    ),
    is_final_project: Boolean(payload.is_final_project),
    is_featured: Boolean(payload.is_featured),
  };

  let savedProject: Project;

  if (payload.id) {
    const idx = store.projects.findIndex((p) => p.id === payload.id);
    if (idx === -1) {
      return { success: false, message: "Proyek tidak ditemukan." };
    }
    savedProject = {
      ...store.projects[idx],
      ...baseFields,
    };
    store.projects[idx] = savedProject;
  } else {
    savedProject = {
      id: `proj-${crypto.randomUUID()}`,
      ...baseFields,
      created_at: new Date().toISOString(),
    };
    store.projects.unshift(savedProject);
  }

  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("projects");
  updateTag(`project:${slug}`);
  revalidatePath("/", "layout");

  return {
    success: true,
    message: payload.id
      ? "Proyek berhasil diperbarui di portfolio.json."
      : "Proyek baru berhasil disimpan ke portfolio.json.",
    data: savedProject,
  };
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses hapus ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const nextProjects = store.projects.filter((p) => p.id !== id);

  if (nextProjects.length === store.projects.length) {
    return { success: false, message: "Proyek tidak ditemukan." };
  }

  store.projects = nextProjects;
  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("projects");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: "Proyek berhasil dihapus dari portfolio.json.",
  };
}
