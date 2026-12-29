"use client";

import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  Edit3,
  GraduationCap,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useState, useTransition } from "react";
import {
  deleteExperienceAction,
  reorderExperienceAction,
  saveExperienceAction,
} from "@/actions/experiences";
import type { Experience, ExperienceCategory } from "@/types/database";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#060B19] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#94A3B8]";

export function ExperiencesManager({
  initialExperiences,
}: {
  initialExperiences: Experience[];
}) {
  const [items, setItems] = useState<Experience[]>(initialExperiences);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [period, setPeriod] = useState("");
  const [category, setCategory] = useState<ExperienceCategory>("work");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState(0);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const sortList = (list: Experience[]) =>
    [...list].sort((a, b) => a.sort_order - b.sort_order);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setCompany("");
    setPeriod("");
    setCategory("work");
    setDescription("");
    setSortOrder(items.length + 1);
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (exp: Experience) => {
    setEditingId(exp.id);
    setTitle(exp.title);
    setCompany(exp.company);
    setPeriod(exp.period);
    setCategory(exp.category);
    setDescription(exp.description);
    setSortOrder(exp.sort_order);
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    startTransition(async () => {
      const res = await saveExperienceAction({
        id: editingId ?? undefined,
        title,
        company,
        period,
        category,
        description,
        sort_order: sortOrder,
      });

      if (!res.success || !res.data) {
        setError(res.message);
        return;
      }

      const saved = res.data;
      setItems((prev) => {
        const exists = prev.some((item) => item.id === saved.id);
        const updated = exists
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [...prev, saved];
        return sortList(updated);
      });

      setFormOpen(false);
      setEditingId(null);
      setFeedback(res.message);
    });
  };

  const handleDelete = (exp: Experience) => {
    if (!window.confirm(`Delete experience "${exp.title}"?`)) return;
    setFeedback(null);
    startTransition(async () => {
      const res = await deleteExperienceAction(exp.id);
      if (res.success) {
        setItems((prev) => prev.filter((item) => item.id !== exp.id));
      }
      setFeedback(res.message);
    });
  };

  const handleNudgeOrder = (exp: Experience, delta: number) => {
    const nextOrder = Math.max(0, exp.sort_order + delta);
    setFeedback(null);
    startTransition(async () => {
      const res = await reorderExperienceAction(exp.id, nextOrder);
      if (res.success) {
        setItems((prev) =>
          sortList(
            prev.map((item) =>
              item.id === exp.id ? { ...item, sort_order: nextOrder } : item
            )
          )
        );
      }
      setFeedback(res.message);
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B1222] px-5 py-4">
        <div className="font-mono text-xs text-[#94A3B8]">
          TOTAL RECORDS:{" "}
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
          <span>Add Experience</span>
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

      {/* Inline Create / Edit Panel */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-blue-500/30 bg-[#0E172A] p-6 shadow-xl shadow-black/30"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                {editingId ? "Update Entry" : "New Entry"}
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                {editingId ? "Edit Experience" : "Add Experience Record"}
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
              <label htmlFor="exp-title" className={labelClass}>
                Title / Role
              </label>
              <input
                id="exp-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Full Stack Developer Intern"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="exp-company" className={labelClass}>
                Company / Institution
              </label>
              <input
                id="exp-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Universitas Esa Unggul"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="exp-period" className={labelClass}>
                Period
              </label>
              <input
                id="exp-period"
                type="text"
                required
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                placeholder="2024 — Present"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="exp-category" className={labelClass}>
                  Category
                </label>
                <select
                  id="exp-category"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ExperienceCategory)
                  }
                  className={inputClass}
                >
                  <option value="work">Work &amp; Internships</option>
                  <option value="academic">Academic &amp; Leadership</option>
                </select>
              </div>

              <div>
                <label htmlFor="exp-order" className={labelClass}>
                  Sort Order
                </label>
                <input
                  id="exp-order"
                  type="number"
                  min={0}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="exp-desc" className={labelClass}>
              Description
            </label>
            <textarea
              id="exp-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe responsibilities, tech stack, and achievements..."
              className={inputClass}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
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
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
              ) : (
                <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{editingId ? "Update Record" : "Save Record"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Timeline Card List */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B1222] p-12 text-center text-sm text-[#64748B]">
          No experience records yet. Click &ldquo;+ Add Experience&rdquo; to create one.
        </div>
      ) : (
        <div className="relative space-y-4 pl-6">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-4 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] via-blue-500/40 to-white/10"
          />

          {items.map((item) => (
            <div
              key={item.id}
              className="admin-card relative flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-start"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#3B82F6] bg-[#060B19]"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-white/10 bg-[#060B19] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#94A3B8]">
                    #{item.sort_order}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                    {item.category === "academic" ? (
                      <>
                        <GraduationCap className="h-3 w-3" strokeWidth={1.75} />
                        <span>Academic &amp; Leadership</span>
                      </>
                    ) : (
                      <>
                        <Briefcase className="h-3 w-3" strokeWidth={1.75} />
                        <span>Work &amp; Internships</span>
                      </>
                    )}
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-blue-400">
                  {item.company}
                </p>
                {item.description && (
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  disabled={isPending}
                  aria-label="Move up"
                  onClick={() => handleNudgeOrder(item, -1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white disabled:opacity-50"
                >
                  <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  aria-label="Move down"
                  onClick={() => handleNudgeOrder(item, 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white disabled:opacity-50"
                >
                  <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  aria-label={`Edit ${item.title}`}
                  onClick={() => openEdit(item)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-blue-400"
                >
                  <Edit3 className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  aria-label={`Delete ${item.title}`}
                  onClick={() => handleDelete(item)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#060B19] text-red-400 transition-colors hover:border-red-500/40 hover:bg-red-500/10 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
