export interface SkillPercentage {
  name: string;
  percentage: number;
}

export interface Profile {
  id: string;
  name: string;
  tagline: string;
  bio: string;
  about_detail: string;
  photo_url: string | null;
  cv_url: string | null;
  email: string;
  github: string | null;
  linkedin: string | null;
  whatsapp: string | null;
  instagram: string | null;
  location: string;
  years_experience: number;
  total_projects: number;
  availability: string;
  skills: string[];
  skill_percentages: SkillPercentage[];
  updated_at: string;
}

export type ProjectStatus = "planning" | "in_progress" | "completed";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem_analysis: string;
  solution: string;
  features: string[];
  tech_stack: string[];
  thumbnail_url: string | null;
  flowchart_url: string | null;
  erd_diagram_url: string | null;
  use_case_url: string | null;
  document_url: string | null;
  github_url: string | null;
  demo_url: string | null;
  status: ProjectStatus;
  progress: number;
  is_final_project: boolean;
  is_featured: boolean;
  created_at: string;
}

export type ExperienceCategory = "work" | "academic";

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  category: ExperienceCategory;
  description: string;
  sort_order: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image: string;
  category?: string;
}

export interface ActionResult<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
