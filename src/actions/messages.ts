"use server";

import { revalidatePath } from "next/cache";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import type { ActionResult } from "@/types/database";

export async function toggleMessageReadAction(
  id: string,
  isRead: boolean
): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses edit ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const target = store.contacts.find((m) => m.id === id);
  if (!target) {
    return { success: false, message: "Pesan tidak ditemukan." };
  }

  target.is_read = isRead;
  await writePortfolioStore(store);

  revalidatePath("/", "layout");
  revalidatePath("/admin");
  revalidatePath("/admin/messages");

  return {
    success: true,
    message: isRead
      ? "Pesan ditandai sudah dibaca."
      : "Pesan ditandai belum dibaca.",
  };
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  if (!isLocalAdminAllowed() || !(await isLocalAdminAuthorized())) {
    return {
      success: false,
      message: "Akses hapus ditolak. Panel CMS hanya aktif di lingkungan lokal.",
    };
  }

  const store = await readPortfolioStore();
  const nextContacts = store.contacts.filter((m) => m.id !== id);
  if (nextContacts.length === store.contacts.length) {
    return { success: false, message: "Pesan tidak ditemukan." };
  }

  store.contacts = nextContacts;
  await writePortfolioStore(store);

  revalidatePath("/", "layout");
  revalidatePath("/admin");
  revalidatePath("/admin/messages");

  return {
    success: true,
    message: "Pesan berhasil dihapus.",
  };
}
