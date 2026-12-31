"use client";

import {
  AlertCircle,
  Award,
  Calendar,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useState, useTransition } from "react";
import {
  deleteCertificateAction,
  saveCertificateAction,
} from "@/actions/certificates";
import { AssetUploader } from "@/components/admin/AssetUploader";
import type { Certificate } from "@/types/database";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#060B19] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#94A3B8]";

export function CertificatesManager({
  initialCertificates,
}: {
  initialCertificates: Certificate[];
}) {
  const [items, setItems] = useState<Certificate[]>(initialCertificates);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setIssuer("");
    setDate("");
    setCategory("");
    setCredentialUrl("");
    setImage(null);
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (cert: Certificate) => {
    setEditingId(cert.id);
    setTitle(cert.title);
    setIssuer(cert.issuer);
    setDate(cert.date);
    setCategory(cert.category ?? "");
    setCredentialUrl(cert.credentialUrl ?? "");
    setImage(cert.image);
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (!image) {
      setError("Silakan unggah gambar sertifikat terlebih dahulu.");
      return;
    }

    startTransition(async () => {
      const res = await saveCertificateAction({
        id: editingId ?? undefined,
        title,
        issuer,
        date,
        category: category || undefined,
        credentialUrl: credentialUrl || undefined,
        image,
      });

      if (!res.success || !res.data) {
        setError(res.message);
        return;
      }

      const saved = res.data;
      setItems((prev) => {
        const exists = prev.some((item) => item.id === saved.id);
        return exists
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev];
      });

      setFormOpen(false);
      setEditingId(null);
      setFeedback(res.message);
    });
  };

  const handleDelete = (cert: Certificate) => {
    if (!window.confirm(`Hapus sertifikat "${cert.title}"?`)) return;
    setFeedback(null);
    startTransition(async () => {
      const res = await deleteCertificateAction(cert.id);
      if (res.success) {
        setItems((prev) => prev.filter((item) => item.id !== cert.id));
      }
      setFeedback(res.message);
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B1222] px-5 py-4">
        <div className="font-mono text-xs text-[#94A3B8]">
          TOTAL CERTIFICATES:{" "}
          <span className="font-bold text-white">
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Add Certificate</span>
        </button>
      </div>

      {feedback && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-emerald-300/70 hover:text-emerald-200"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Create / Edit Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-blue-500/30 bg-[#0E172A] p-6 shadow-xl shadow-black/30"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                {editingId ? "Update Certificate" : "New Certificate"}
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                {editingId ? "Edit Sertifikat" : "Tambah Sertifikat Baru"}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close form"
              onClick={() => setFormOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B1222] text-[#94A3B8] hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="cert-title" className={labelClass}>
                Judul Sertifikat
              </label>
              <input
                id="cert-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Belajar Pengembangan Web Intermediate"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cert-issuer" className={labelClass}>
                Penerbit (Issuer)
              </label>
              <input
                id="cert-issuer"
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="Dicoding / Huawei / Universitas Esa Unggul"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cert-date" className={labelClass}>
                Tanggal
              </label>
              <input
                id="cert-date"
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Okt 2026"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cert-category" className={labelClass}>
                Kategori (Opsional)
              </label>
              <input
                id="cert-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Web Development / Networking / Cloud"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="cert-url" className={labelClass}>
                Link Kredensial (Opsional)
              </label>
              <input
                id="cert-url"
                type="url"
                value={credentialUrl}
                onChange={(e) => setCredentialUrl(e.target.value)}
                placeholder="https://www.dicoding.com/certificates/..."
                className={inputClass}
              />
            </div>
          </div>

          <AssetUploader
            label="Gambar Sertifikat (PNG, JPG, JPEG, WebP — Maks. 5MB)"
            folder="certificates"
            accept=".png,.jpg,.jpeg,.webp"
            value={image}
            onChange={setImage}
            kind="image"
            hint="Disimpan ke public/uploads/certificates/ (PNG, JPG, JPEG, WebP, maks. 5MB)"
          />

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
              />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-[#94A3B8] hover:border-white/25 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
            >
              {isPending ? (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin"
                  strokeWidth={1.75}
                />
              ) : (
                <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>
                {editingId ? "Simpan Perubahan" : "Simpan Sertifikat"}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* Certificates Grid */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-12 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Award className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <p className="text-sm font-semibold text-white">
            Belum ada sertifikat
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Klik &ldquo;Add Certificate&rdquo; untuk mengunggah gambar sertifikat baru.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cert) => (
            <div
              key={cert.id}
              className="admin-card flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#060B19]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    {cert.category ? (
                      <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-blue-300">
                        {cert.category}
                      </span>
                    ) : (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-[#94A3B8]">
                        Certificate
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B]">
                      <Calendar className="h-3 w-3" />
                      <span>{cert.date}</span>
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                  <p className="mt-1 text-xs font-medium text-blue-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
                    >
                      <span>Credential</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-[#64748B]">
                      No credential URL
                    </span>
                  )}

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={`Edit ${cert.title}`}
                      onClick={() => openEdit(cert)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-blue-400"
                    >
                      <Edit3 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      disabled={isPending}
                      aria-label={`Delete ${cert.title}`}
                      onClick={() => handleDelete(cert)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-red-400 transition-colors hover:border-red-500/40 hover:bg-red-500/10 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
