"use client";

import { AlertCircle, Loader2, Plus, Save, X } from "lucide-react";
import { useState, useTransition } from "react";
import { saveProjectAction } from "@/actions/projects";
import { slugify } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types/database";
import { AssetUploader } from "./AssetUploader";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#060B19] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#94A3B8]";

interface ProjectFormModalProps {
  project: Project | null;
  onClose: () => void;
  onSaved: (saved: Project) => void;
}

export function ProjectFormModal({
  project,
  onClose,
  onSaved,
}: ProjectFormModalProps) {
  const isEditing = Boolean(project);

  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [description, setDescription] = useState(project?.description ?? "");
  const [problemAnalysis, setProblemAnalysis] = useState(
    project?.problem_analysis ?? ""
  );
  const [solution, setSolution] = useState(project?.solution ?? "");
  const [features, setFeatures] = useState<string[]>(project?.features ?? []);
  const [newFeature, setNewFeature] = useState("");
  const [techStack, setTechStack] = useState<string[]>(
    project?.tech_stack ?? []
  );
  const [newTech, setNewTech] = useState("");

  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(
    project?.thumbnail_url ?? null
  );
  const [flowchartUrl, setFlowchartUrl] = useState<string | null>(
    project?.flowchart_url ?? null
  );
  const [erdUrl, setErdUrl] = useState<string | null>(
    project?.erd_diagram_url ?? null
  );
  const [useCaseUrl, setUseCaseUrl] = useState<string | null>(
    project?.use_case_url ?? null
  );
  const [documentUrl, setDocumentUrl] = useState<string | null>(
    project?.document_url ?? null
  );

  const [githubUrl, setGithubUrl] = useState(project?.github_url ?? "");
  const [demoUrl, setDemoUrl] = useState(project?.demo_url ?? "");
  const [status, setStatus] = useState<ProjectStatus>(
    project?.status ?? "planning"
  );
  const [progress, setProgress] = useState(project?.progress ?? 0);
  const [isFeatured, setIsFeatured] = useState(project?.is_featured ?? false);
  const [isFinalProject, setIsFinalProject] = useState(
    project?.is_final_project ?? false
  );

  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const addTech = () => {
    const val = newTech.trim();
    if (!val) return;
    if (!techStack.includes(val)) {
      setTechStack((prev) => [...prev, val]);
    }
    setNewTech("");
  };

  const addFeature = () => {
    const val = newFeature.trim();
    if (!val) return;
    setFeatures((prev) => [...prev, val]);
    setNewFeature("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await saveProjectAction({
        id: project?.id,
        title,
        slug: slug || slugify(title),
        description,
        problem_analysis: problemAnalysis,
        solution,
        features,
        tech_stack: techStack,
        thumbnail_url: thumbnailUrl,
        flowchart_url: flowchartUrl,
        erd_diagram_url: erdUrl,
        use_case_url: useCaseUrl,
        document_url: documentUrl,
        github_url: githubUrl || null,
        demo_url: demoUrl || null,
        status,
        progress,
        is_final_project: isFinalProject,
        is_featured: isFeatured,
      });

      if (!res.success || !res.data) {
        setError(res.message);
        return;
      }

      onSaved(res.data);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? "Edit Project" : "New Project"}
      className="fixed inset-0 z-50 flex justify-end bg-[#060B19]/80 backdrop-blur-sm"
    >
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-Over Drawer */}
      <div className="flex h-full w-full max-w-3xl flex-col border-l border-white/10 bg-[#0B1222] shadow-2xl shadow-black/70">
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#080E1E] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
              {isEditing ? "Edit Project" : "Create New Project"}
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold text-white">
              {isEditing ? project?.title : "New Project Case Study"}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close drawer"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0B1222] text-[#94A3B8] transition-colors hover:border-blue-500/40 hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          id="project-drawer-form"
          onSubmit={handleSubmit}
          className="flex-1 space-y-6 overflow-y-auto p-6"
        >
          {/* SECTION 1 — MAIN INFO */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0E172A]/60 p-5">
            <div className="border-b border-white/10 pb-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Section 01
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-white">
                Main Information &amp; Status
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-title" className={labelClass}>
                  Project Title
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Enterprise Asset System"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="proj-slug" className={labelClass}>
                  Slug (Auto-generated)
                </label>
                <input
                  id="proj-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="enterprise-asset-system"
                  className={`${inputClass} font-mono text-xs`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#060B19] p-4 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label htmlFor="proj-status" className={labelClass}>
                  Status
                </label>
                <select
                  id="proj-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                  className={inputClass}
                >
                  <option value="planning">Planning</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="sm:col-span-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="proj-progress"
                    className="text-xs font-semibold text-[#94A3B8]"
                  >
                    Progress
                  </label>
                  <span className="font-mono text-xs font-bold tabular-nums text-blue-400">
                    {progress}%
                  </span>
                </div>
                <input
                  id="proj-progress"
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#2563EB]"
                />
              </div>

              <div className="flex flex-col justify-center gap-2.5 sm:col-span-4">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-white">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  <span>Featured Project</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-white">
                  <input
                    type="checkbox"
                    checked={isFinalProject}
                    onChange={(e) => setIsFinalProject(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  <span>Final Project Badge</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-demo" className={labelClass}>
                  Live Demo URL
                </label>
                <input
                  id="proj-demo"
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://project.vercel.app"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="proj-github" className={labelClass}>
                  GitHub Repository URL
                </label>
                <input
                  id="proj-github"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/repo"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* SECTION 2 — CASE STUDY & FEATURES */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0E172A]/60 p-5">
            <div className="border-b border-white/10 pb-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Section 02
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-white">
                Case Study, Tech Stack &amp; Key Features
              </h3>
            </div>

            <div>
              <label htmlFor="proj-desc" className={labelClass}>
                Description / Overview
              </label>
              <textarea
                id="proj-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ringkasan tujuan dan cakupan proyek..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-problem" className={labelClass}>
                  Problem Analysis
                </label>
                <textarea
                  id="proj-problem"
                  rows={4}
                  value={problemAnalysis}
                  onChange={(e) => setProblemAnalysis(e.target.value)}
                  placeholder="Akar permasalahan yang diselesaikan..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="proj-solution" className={labelClass}>
                  Proposed Solution
                </label>
                <textarea
                  id="proj-solution"
                  rows={4}
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  placeholder="Pendekatan arsitektur dan solusi teknis..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-2.5 pt-1">
              <span className={labelClass}>Tech Stack</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTech}
                  onChange={(e) => setNewTech(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTech();
                    }
                  }}
                  placeholder="Type tech and press Enter (e.g. Laravel, MySQL)"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addTech}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-blue-500/30 bg-blue-600/15 px-3.5 py-2 text-xs font-semibold text-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Add</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-[#060B19] px-3 py-1 text-xs font-semibold text-white"
                  >
                    <span>{tech}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${tech}`}
                      onClick={() =>
                        setTechStack((prev) =>
                          prev.filter((item) => item !== tech)
                        )
                      }
                      className="text-[#64748B] hover:text-red-400"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features List */}
            <div className="space-y-2.5 pt-1">
              <span className={labelClass}>Key Features</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addFeature();
                    }
                  }}
                  placeholder="Add a feature bullet and press Enter..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-blue-500/30 bg-blue-600/15 px-3.5 py-2 text-xs font-semibold text-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Add</span>
                </button>
              </div>

              <ul className="space-y-2">
                {features.map((feat, idx) => (
                  <li
                    key={`${feat}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#060B19] px-3.5 py-2.5 text-xs text-[#F8FAFC]"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      aria-label="Remove feature"
                      onClick={() =>
                        setFeatures((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-[#64748B] hover:text-red-400"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* SECTION 3 — VISUALS & REPORT DOCUMENT */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0E172A]/60 p-5">
            <div className="border-b border-white/10 pb-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Section 03
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-white">
                Visual Assets &amp; Report PDF
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <AssetUploader
                label="Thumbnail Image (16:9)"
                folder="projects/thumbnails"
                accept="image/png,image/jpeg,image/webp"
                value={thumbnailUrl}
                onChange={setThumbnailUrl}
                kind="image"
              />
              <AssetUploader
                label="Project Document (PDF)"
                folder="projects/documents"
                accept="application/pdf"
                value={documentUrl}
                onChange={setDocumentUrl}
                kind="pdf"
              />
              <AssetUploader
                label="Flowchart Diagram"
                folder="projects/flowcharts"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                value={flowchartUrl}
                onChange={setFlowchartUrl}
                kind="image"
              />
              <AssetUploader
                label="ERD Diagram"
                folder="projects/erd"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                value={erdUrl}
                onChange={setErdUrl}
                kind="image"
              />
              <AssetUploader
                label="Use Case Diagram"
                folder="projects/use-cases"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                value={useCaseUrl}
                onChange={setUseCaseUrl}
                kind="image"
              />
            </div>
          </section>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
              />
              <span>{error}</span>
            </div>
          )}
        </form>

        {/* Sticky Drawer Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-white/10 bg-[#080E1E] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-[#94A3B8] transition-colors hover:border-white/25 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="project-drawer-form"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" strokeWidth={1.75} />
                <span>{isEditing ? "Save Changes" : "Publish Project"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
