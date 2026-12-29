import type { ProjectStatus } from "@/types/database";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "RB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function formatWhatsAppUrl(whatsapp: string | null): string | null {
  if (!whatsapp) return null;
  if (whatsapp.startsWith("http://") || whatsapp.startsWith("https://")) {
    return whatsapp;
  }
  const digits = whatsapp.replace(/[^\d]/g, "");
  if (!digits) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export function getGoogleMapsUrl(location: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  completed: {
    label: "Completed",
    dotClass: "bg-[#10B981]",
    badgeClass: "border-[#10B981]/30 text-[#10B981]",
  },
  in_progress: {
    label: "In Progress",
    dotClass: "bg-[#C4B5FD]",
    badgeClass: "border-[#C4B5FD]/30 text-[#C4B5FD]",
  },
  planning: {
    label: "Planning",
    dotClass: "bg-[#71717A]",
    badgeClass: "border-white/15 text-[#A1A1AA]",
  },
};
