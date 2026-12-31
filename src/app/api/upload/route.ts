import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";

const IMAGE_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
]);

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

const LEGACY_EXTRA_MIME_TYPES = new Set(["image/svg+xml", "application/pdf"]);
const LEGACY_EXTRA_EXTENSIONS = new Set([".svg", ".pdf"]);

const IMAGE_ONLY_FOLDERS = new Set(["certificates", "projects"]);

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_LEGACY_DOC_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB for CV/PDF

function sanitizeFolder(raw: FormDataEntryValue | null): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "");
  if (!cleaned) return null;
  return cleaned;
}

function getFileExtension(name: string): string {
  const dotIndex = name.lastIndexOf(".");
  return dotIndex > -1 ? name.slice(dotIndex).toLowerCase() : "";
}

function sanitizeFileName(name: string, fallbackExt: string): string {
  const dotIndex = name.lastIndexOf(".");
  const rawExt = dotIndex > -1 ? name.slice(dotIndex).toLowerCase() : "";
  const safeExt = /^\.[a-z0-9]{1,8}$/.test(rawExt) ? rawExt : fallbackExt;
  const base = (dotIndex > -1 ? name.slice(0, dotIndex) : name)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${base || "asset"}${safeExt}`;
}

function extFromMime(mime: string): string {
  switch (mime) {
    case "image/png":
      return ".png";
    case "image/jpeg":
    case "image/jpg":
      return ".jpg";
    case "image/webp":
      return ".webp";
    case "image/svg+xml":
      return ".svg";
    case "application/pdf":
      return ".pdf";
    default:
      return "";
  }
}

export async function POST(request: Request) {
  if (!isLocalAdminAllowed()) {
    return NextResponse.json(
      { error: "Uploads are disabled outside local development." },
      { status: 404 }
    );
  }

  const authorized = await isLocalAdminAuthorized();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = sanitizeFolder(formData.get("folder"));

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File tidak ditemukan dalam permintaan." },
        { status: 400 }
      );
    }

    const ext = getFileExtension(file.name);
    const mime = (file.type || "").toLowerCase();
    const isStrictImageFolder = folder ? IMAGE_ONLY_FOLDERS.has(folder) : false;

    const isAllowedImage =
      (mime ? IMAGE_MIME_TYPES.has(mime) : true) &&
      (ext ? IMAGE_EXTENSIONS.has(ext) : IMAGE_MIME_TYPES.has(mime));

    const isAllowedLegacyDoc =
      !isStrictImageFolder &&
      ((mime && LEGACY_EXTRA_MIME_TYPES.has(mime)) ||
        (ext && LEGACY_EXTRA_EXTENSIONS.has(ext)));

    if (!isAllowedImage && !isAllowedLegacyDoc) {
      return NextResponse.json(
        {
          error:
            "Format file tidak didukung. Gunakan gambar PNG, JPG, JPEG, atau WebP.",
        },
        { status: 400 }
      );
    }

    const maxBytes = isAllowedLegacyDoc
      ? MAX_LEGACY_DOC_SIZE_BYTES
      : MAX_IMAGE_SIZE_BYTES;

    if (file.size === 0 || file.size > maxBytes) {
      const limitMb = Math.round(maxBytes / (1024 * 1024));
      return NextResponse.json(
        { error: `Ukuran file harus antara 1 byte hingga ${limitMb} MB.` },
        { status: 400 }
      );
    }

    const uploadsBaseDir = path.join(process.cwd(), "public", "uploads");
    const targetDir = folder ? path.join(uploadsBaseDir, folder) : uploadsBaseDir;
    await fs.mkdir(targetDir, { recursive: true });

    const safeFileName = sanitizeFileName(file.name, extFromMime(mime));
    const uniqueName = `${Date.now()}-${safeFileName}`;
    const destPath = path.join(targetDir, uniqueName);
    const buffer = Buffer.from(await file.arrayBuffer());

    await fs.writeFile(destPath, buffer);

    const publicUrl = folder
      ? `/uploads/${folder}/${uniqueName}`
      : `/uploads/${uniqueName}`;

    return NextResponse.json({
      url: publicUrl,
      fileName: uniqueName,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan file lokal.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
