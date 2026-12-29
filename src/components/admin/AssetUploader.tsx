"use client";

import { FileText, ImageIcon, Loader2, Trash2, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AssetUploaderProps {
  label: string;
  folder?: string;
  accept: string;
  value: string | null;
  onChange: (url: string | null) => void;
  kind?: "image" | "pdf";
  hint?: string;
}

export function AssetUploader({
  label,
  folder,
  accept,
  value,
  onChange,
  kind = "image",
  hint,
}: AssetUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (folder) {
        formData.append("folder", folder);
      }

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !payload.url) {
        throw new Error(payload.error || "Gagal mengunggah file ke public/uploads/.");
      }

      onChange(payload.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#94A3B8]">{label}</span>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#64748B] transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 className="h-3 w-3" strokeWidth={1.75} />
            <span>Remove</span>
          </button>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          void processFile(dropped);
        }}
        className={cn(
          "rounded-xl border border-dashed p-3.5 transition-all",
          dragging
            ? "border-blue-500 bg-blue-600/10"
            : "border-white/15 bg-[#060B19]"
        )}
      >
        {value ? (
          kind === "image" ? (
            <div className="mb-3 overflow-hidden rounded-lg border border-white/10 bg-[#0B1222]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt={label}
                className="max-h-48 w-full object-contain"
              />
            </div>
          ) : (
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="mb-3 flex items-center gap-2.5 rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-2.5 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-500/20"
            >
              <FileText className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span className="truncate font-mono text-[11px]">{value}</span>
            </a>
          )
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="mb-3 flex w-full flex-col items-center justify-center rounded-lg border border-white/[0.06] bg-[#0B1222]/70 px-4 py-6 text-center transition-colors hover:border-blue-500/35"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
              {kind === "image" ? (
                <ImageIcon className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <FileText className="h-5 w-5" strokeWidth={1.75} />
              )}
            </span>
            <p className="mt-2.5 text-xs font-semibold text-white">
              Click or drag &amp; drop to upload
            </p>
            <p className="mt-0.5 text-[11px] text-[#64748B]">
              {hint ||
                (kind === "image"
                  ? "Saves directly to public/uploads/ (PNG, JPG, WEBP)"
                  : "Saves directly to public/uploads/ (PDF)")}
            </p>
          </button>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={(e) => void processFile(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-600/15 px-3 py-1.5 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-600 hover:text-white disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <UploadCloud className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{value ? "Replace" : "Browse"}</span>
              </>
            )}
          </button>

          <input
            type="text"
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value || null)}
            placeholder="/uploads/file.png or https://..."
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0B1222] px-3 py-1.5 font-mono text-[11px] text-white placeholder:text-[#64748B] focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}
