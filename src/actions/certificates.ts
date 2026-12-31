"use server";

import crypto from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import type { ActionResult, Certificate } from "@/types/database";

export interface CertificatePayload {
  id?: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image: string;
  category?: string;
}

export async function saveCertificateAction(
  payload: CertificatePayload
): Promise<ActionResult<Certificate>> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const title = payload.title.trim();
  const issuer = payload.issuer.trim();
  const date = payload.date.trim();
  const image = payload.image.trim();
  const credentialUrl = payload.credentialUrl?.trim() || undefined;
  const category = payload.category?.trim() || undefined;

  if (!title || !issuer || !date) {
    return {
      success: false,
      message: "Judul sertifikat, penerbit, dan tanggal wajib diisi.",
    };
  }

  if (!image) {
    return {
      success: false,
      message: "Gambar sertifikat wajib diunggah terlebih dahulu.",
    };
  }

  const store = await readPortfolioStore();

  const recordFields: Omit<Certificate, "id"> = {
    title,
    issuer,
    date,
    image,
    ...(credentialUrl ? { credentialUrl } : {}),
    ...(category ? { category } : {}),
  };

  let saved: Certificate;

  if (payload.id) {
    const idx = store.certificates.findIndex((c) => c.id === payload.id);
    if (idx === -1) {
      return { success: false, message: "Sertifikat tidak ditemukan." };
    }
    saved = {
      id: store.certificates[idx].id,
      ...recordFields,
    };
    store.certificates[idx] = saved;
  } else {
    saved = {
      id: `cert-${crypto.randomUUID()}`,
      ...recordFields,
    };
    store.certificates.unshift(saved);
  }

  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("certificates");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: payload.id
      ? "Sertifikat berhasil diperbarui."
      : "Sertifikat baru berhasil ditambahkan.",
    data: saved,
  };
}

export async function deleteCertificateAction(
  id: string
): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses hapus ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const nextCertificates = store.certificates.filter((c) => c.id !== id);
  if (nextCertificates.length === store.certificates.length) {
    return { success: false, message: "Sertifikat tidak ditemukan." };
  }

  store.certificates = nextCertificates;
  await writePortfolioStore(store);

  updateTag("portfolio");
  updateTag("certificates");
  revalidatePath("/", "layout");

  return {
    success: true,
    message: "Sertifikat berhasil dihapus.",
  };
}
