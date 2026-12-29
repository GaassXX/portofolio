"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { isLocalAdminAllowed } from "@/lib/admin-guard";
import { readPortfolioStore, writePortfolioStore } from "@/lib/data/store";
import type { ActionResult } from "@/types/database";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactActionData {
  mailtoUrl?: string;
  mode: "local-saved" | "direct-handoff";
}

export async function submitContactAction(
  _prevState: ActionResult<ContactActionData> | null,
  formData: FormData
): Promise<ActionResult<ContactActionData>> {
  const locale = String(formData.get("locale") ?? "en") === "id" ? "id" : "en";
  const isId = locale === "id";

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) {
    return {
      success: false,
      message: isId
        ? "Nama minimal terdiri dari 2 karakter."
        : "Name must be at least 2 characters.",
    };
  }
  if (!EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: isId
        ? "Format alamat email tidak valid."
        : "Please enter a valid email address.",
    };
  }
  if (subject.length < 3) {
    return {
      success: false,
      message: isId
        ? "Subjek minimal terdiri dari 3 karakter."
        : "Subject must be at least 3 characters.",
    };
  }
  if (message.length < 10) {
    return {
      success: false,
      message: isId
        ? "Pesan minimal terdiri dari 10 karakter."
        : "Message must be at least 10 characters.",
    };
  }

  const store = await readPortfolioStore();
  const mailBody = isId
    ? `Halo ${store.profile.name},\n\nNama: ${name}\nEmail: ${email}\n\n${message}`
    : `Hello ${store.profile.name},\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:${store.profile.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(mailBody)}`;

  // On Vercel / production (read-only filesystem), gracefully hand off to mailto / WhatsApp
  if (!isLocalAdminAllowed()) {
    return {
      success: true,
      message: isId
        ? "Pesan Anda siap dikirim! Klik tombol di bawah untuk melanjutkan langsung melalui aplikasi Email atau WhatsApp."
        : "Your message is ready to send! Click a button below to continue directly via your Email app or WhatsApp.",
      data: {
        mailtoUrl,
        mode: "direct-handoff",
      },
    };
  }

  try {
    store.contacts.unshift({
      id: `msg-${crypto.randomUUID()}`,
      name,
      email,
      subject,
      message,
      is_read: false,
      created_at: new Date().toISOString(),
    });

    await writePortfolioStore(store);
    revalidatePath("/admin");
    revalidatePath("/admin/messages");

    return {
      success: true,
      message: isId
        ? "Pesan berhasil dikirim dan tersimpan di kotak masuk lokal (/admin/messages)."
        : "Message sent successfully and saved to the local inbox (/admin/messages).",
      data: {
        mailtoUrl,
        mode: "local-saved",
      },
    };
  } catch {
    return {
      success: true,
      message: isId
        ? "Pesan Anda siap dikirim! Gunakan tombol di bawah untuk langsung mengirim melalui Email atau WhatsApp."
        : "Your message is ready to send! Use a button below to send directly via Email or WhatsApp.",
      data: {
        mailtoUrl,
        mode: "direct-handoff",
      },
    };
  }
}
