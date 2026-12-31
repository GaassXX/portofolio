import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import {
  getLocalAdminPassword,
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore } from "@/lib/data/store";
import type {
  Certificate,
  ContactMessage,
  Experience,
  Profile,
  Project,
} from "@/types/database";

export interface LocalAdminUser {
  email: string;
}

export async function getOptionalAdminUser(): Promise<LocalAdminUser | null> {
  await connection();
  if (!isLocalAdminAllowed()) return null;
  const authorized = await isLocalAdminAuthorized();
  if (!authorized) return null;
  return { email: "local-cms@localhost" };
}

export async function requireAdminUser(): Promise<{
  user: LocalAdminUser;
  passwordProtected: boolean;
}> {
  await connection();

  if (!isLocalAdminAllowed()) {
    notFound();
  }

  const passwordProtected = Boolean(getLocalAdminPassword());
  const authorized = await isLocalAdminAuthorized();

  if (!authorized) {
    redirect("/login");
  }

  return {
    user: { email: "local-cms@localhost" },
    passwordProtected,
  };
}

export async function getAdminUnreadCount(): Promise<number> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return store.contacts.filter((m) => !m.is_read).length;
}

export async function getAdminDashboardData() {
  await requireAdminUser();
  const store = await readPortfolioStore();

  const sortedProjects = [...store.projects].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
  const sortedMessages = [...store.contacts].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );

  return {
    metrics: {
      totalProjects: sortedProjects.length,
      completedProjects: sortedProjects.filter((p) => p.status === "completed")
        .length,
      totalExperiences: store.experiences.length,
      totalCertificates: store.certificates.length,
      unreadMessages: sortedMessages.filter((m) => !m.is_read).length,
    },
    recentMessages: sortedMessages.slice(0, 6),
    recentProjects: sortedProjects.slice(0, 5),
  };
}

export async function getAdminProfile(): Promise<Profile> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return store.profile;
}

export async function getAdminProjects(): Promise<Project[]> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return [...store.projects].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function getAdminExperiences(): Promise<Experience[]> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return [...store.experiences].sort((a, b) => {
    if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
    return b.created_at.localeCompare(a.created_at);
  });
}

export async function getAdminMessages(): Promise<ContactMessage[]> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return [...store.contacts].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function getAdminCertificates(): Promise<Certificate[]> {
  await requireAdminUser();
  const store = await readPortfolioStore();
  return [...store.certificates];
}
