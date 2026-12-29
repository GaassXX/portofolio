import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  isLocalAdminAllowed,
  isLocalAdminAuthorized,
} from "@/lib/admin-guard";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
]);

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

function sanitizeFileName(name: string): string {
  const dotIndex = name.lastIndexOf(".");
  const ext = dotIndex > -1 ? name.slice(dotIndex).toLowerCase() : "";
  const safeExt = /^\.[a-z0-9]{1,8}$/.test(ext) ? ext : "";
  const base = (dotIndex > -1 ? name.slice(0, dotIndex) : name)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${base || "asset"}${safeExt}`;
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

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File tidak ditemukan dalam permintaan." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file harus antara 1 byte hingga 15 MB." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Tipe file tidak didukung: ${file.type}` },
        { status: 400 }
      );
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const uniqueName = `${Date.now()}-${sanitizeFileName(file.name)}`;
    const destPath = path.join(uploadsDir, uniqueName);
    const buffer = Buffer.from(await file.arrayBuffer());

    await fs.writeFile(destPath, buffer);

    return NextResponse.json({
      url: `/uploads/${uniqueName}`,
      fileName: uniqueName,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan file lokal.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
