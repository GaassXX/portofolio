"use client";

import {
  AlertCircle,
  Briefcase,
  Camera,
  CheckCircle2,
  Code2,
  Loader2,
  Mail,
  MessageCircle,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useState, useTransition } from "react";
import { updateProfileAction } from "@/actions/profile";
import type { Profile, SkillPercentage } from "@/types/database";
import { AssetUploader } from "./AssetUploader";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#060B19] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const iconInputClass =
  "w-full rounded-xl border border-white/10 bg-[#060B19] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-1.5 block text-xs font-semibold text-[#94A3B8]";

export function ProfileEditorForm({ initialProfile }: { initialProfile: Profile }) {
  const [name, setName] = useState(initialProfile.name);
  const [tagline, setTagline] = useState(initialProfile.tagline);
  const [bio, setBio] = useState(initialProfile.bio);
  const [aboutDetail, setAboutDetail] = useState(initialProfile.about_detail);
  const [photoUrl, setPhotoUrl] = useState<string | null>(initialProfile.photo_url);
  const [cvUrl, setCvUrl] = useState<string | null>(initialProfile.cv_url);
  const [email, setEmail] = useState(initialProfile.email);
  const [github, setGithub] = useState(initialProfile.github ?? "");
  const [linkedin, setLinkedin] = useState(initialProfile.linkedin ?? "");
  const [whatsapp, setWhatsapp] = useState(initialProfile.whatsapp ?? "");
  const [instagram, setInstagram] = useState(initialProfile.instagram ?? "");
  const [location, setLocation] = useState(initialProfile.location);
  const [yearsExp, setYearsExp] = useState(initialProfile.years_experience);
  const [totalProjects, setTotalProjects] = useState(initialProfile.total_projects);
  const [availability, setAvailability] = useState(initialProfile.availability);
  const [skills, setSkills] = useState<string[]>(initialProfile.skills);
  const [newSkill, setNewSkill] = useState("");
  const [skillPercentages, setSkillPercentages] = useState<SkillPercentage[]>(
    initialProfile.skill_percentages
  );

  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setNewSkill("");
  };

  const removeSkill = (target: string) => {
    setSkills((prev) => prev.filter((item) => item !== target));
  };

  const addSkillPercentage = () => {
    setSkillPercentages((prev) => [...prev, { name: "", percentage: 80 }]);
  };

  const updateSkillPercentage = (
    index: number,
    patch: Partial<SkillPercentage>
  ) => {
    setSkillPercentages((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, ...patch } : row))
    );
  };

  const removeSkillPercentage = (index: number) => {
    setSkillPercentages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const result = await updateProfileAction({
        id: initialProfile.id || undefined,
        name,
        tagline,
        bio,
        about_detail: aboutDetail,
        photo_url: photoUrl,
        cv_url: cvUrl,
        email,
        github: github || null,
        linkedin: linkedin || null,
        whatsapp: whatsapp || null,
        instagram: instagram || null,
        location,
        years_experience: yearsExp,
        total_projects: totalProjects,
        availability,
        skills,
        skill_percentages: skillPercentages,
      });
      setStatus({ ok: result.success, msg: result.message });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-20">
      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (5 cols): Media & Contact Links */}
        <div className="space-y-6 lg:col-span-5">
          {/* Portrait & CV Card */}
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <div className="border-b border-white/10 pb-3.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Media &amp; Resume
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Profile Photo &amp; CV
              </h2>
            </div>

            <AssetUploader
              label="Profile Photo"
              folder="profile"
              accept="image/png,image/jpeg,image/webp"
              value={photoUrl}
              onChange={setPhotoUrl}
              kind="image"
              hint="PNG transparan / portrait 4:5 direkomendasikan"
            />

            <AssetUploader
              label="Curriculum Vitae (PDF)"
              folder="cv"
              accept="application/pdf"
              value={cvUrl}
              onChange={setCvUrl}
              kind="pdf"
              hint="PDF file untuk tombol Download CV"
            />
          </section>

          {/* Contact & Social Links Card */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <div className="border-b border-white/10 pb-3.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Social Channels
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Contact &amp; Links
              </h2>
            </div>

            <div>
              <label htmlFor="prof-email" className={labelClass}>
                Primary Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  id="prof-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={iconInputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-github" className={labelClass}>
                GitHub URL
              </label>
              <div className="relative">
                <Code2
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  id="prof-github"
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="https://github.com/username"
                  className={iconInputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-linkedin" className={labelClass}>
                LinkedIn URL
              </label>
              <div className="relative">
                <Briefcase
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  id="prof-linkedin"
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className={iconInputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-ig" className={labelClass}>
                Instagram URL
              </label>
              <div className="relative">
                <Camera
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  id="prof-ig"
                  type="url"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="https://instagram.com/username"
                  className={iconInputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-wa" className={labelClass}>
                WhatsApp (Number or Link)
              </label>
              <div className="relative">
                <MessageCircle
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  id="prof-wa"
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="6281234567890"
                  className={iconInputClass}
                />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (7 cols): Identity, Metrics, Skills Tags, Skill Percentages */}
        <div className="space-y-6 lg:col-span-7">
          {/* Core Profile Card */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <div className="border-b border-white/10 pb-3.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                Core Details
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Identity &amp; Narrative
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prof-name" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="prof-tagline" className={labelClass}>
                  Tagline (use | to split blue accent)
                </label>
                <input
                  id="prof-tagline"
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Full Stack Developer | Informatics Student"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prof-location" className={labelClass}>
                  Location
                </label>
                <input
                  id="prof-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="prof-avail" className={labelClass}>
                  Availability Status
                </label>
                <input
                  id="prof-avail"
                  type="text"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-years" className={labelClass}>
                  Years Experience
                </label>
                <input
                  id="prof-years"
                  type="number"
                  min={0}
                  value={yearsExp}
                  onChange={(e) => setYearsExp(Number(e.target.value))}
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label htmlFor="prof-projects" className={labelClass}>
                  Total Projects
                </label>
                <input
                  id="prof-projects"
                  type="number"
                  min={0}
                  value={totalProjects}
                  onChange={(e) => setTotalProjects(Number(e.target.value))}
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-bio" className={labelClass}>
                Short Bio (Hero Section)
              </label>
              <textarea
                id="prof-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="prof-about" className={labelClass}>
                About Detail (Full Story)
              </label>
              <textarea
                id="prof-about"
                rows={5}
                value={aboutDetail}
                onChange={(e) => setAboutDetail(e.target.value)}
                className={inputClass}
              />
            </div>
          </section>

          {/* Interactive Skills Tag Input */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <div className="border-b border-white/10 pb-3.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                My Skills Bar
              </p>
              <h2 className="mt-0.5 text-base font-bold text-white">
                Technology Tags
              </h2>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Type a skill and press Enter (e.g. Laravel, Flutter)..."
                className={inputClass}
              />
              <button
                type="button"
                onClick={addSkill}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-600/15 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
              >
                <Plus className="h-4 w-4" strokeWidth={1.75} />
                <span>Add</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-[#0E172A] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${skill}`}
                    onClick={() => removeSkill(skill)}
                    className="rounded-full p-0.5 text-[#64748B] transition-colors hover:bg-red-500/15 hover:text-red-400"
                  >
                    <X className="h-3 w-3" strokeWidth={2} />
                  </button>
                </span>
              ))}
            </div>
          </section>

          {/* Dynamic Skill Percentages Repeater */}
          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1222] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400">
                  Proficiency Bars
                </p>
                <h2 className="mt-0.5 text-base font-bold text-white">
                  Skill Percentages
                </h2>
              </div>

              <button
                type="button"
                onClick={addSkillPercentage}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-600/15 px-3 py-1.5 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Add Skill Metric</span>
              </button>
            </div>

            <div className="space-y-3">
              {skillPercentages.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#060B19] p-3.5 sm:grid-cols-12"
                >
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) =>
                        updateSkillPercentage(idx, { name: e.target.value })
                      }
                      placeholder="Domain name (e.g. Laravel & Backend)"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={row.percentage}
                      onChange={(e) =>
                        updateSkillPercentage(idx, {
                          percentage: Number(e.target.value),
                        })
                      }
                      className="flex-1 accent-[#2563EB]"
                    />
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={row.percentage}
                      onChange={(e) =>
                        updateSkillPercentage(idx, {
                          percentage: Math.max(
                            0,
                            Math.min(100, Number(e.target.value) || 0)
                          ),
                        })
                      }
                      className="w-16 rounded-lg border border-white/10 bg-[#0B1222] px-2 py-1 text-center font-mono text-xs text-blue-300 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end sm:col-span-1">
                    <button
                      type="button"
                      aria-label="Remove metric"
                      onClick={() => removeSkillPercentage(idx)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#64748B] transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Sticky Save Bar + Toast Feedback */}
      <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#0E172A]/95 px-5 py-3.5 shadow-2xl shadow-black/50 backdrop-blur-md">
        <div className="flex items-center gap-2.5 text-xs">
          {status ? (
            status.ok ? (
              <span className="inline-flex items-center gap-2 font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                <span>{status.msg}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 font-medium text-red-400">
                <AlertCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>{status.msg}</span>
              </span>
            )
          ) : (
            <span className="text-[#94A3B8]">
              Changes will immediately revalidate public portfolio pages.
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" strokeWidth={1.75} />
              <span>Save Profile Changes</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
