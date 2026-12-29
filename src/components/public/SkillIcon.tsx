"use client";

import { Code2, Network } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const DEVICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

interface DeviconMapping {
  slug: string;
  variant?: string;
  invertOnDark?: boolean;
}

const SKILL_ICON_MAP: Record<string, DeviconMapping> = {
  // Languages
  "c++": { slug: "cplusplus" },
  cpp: { slug: "cplusplus" },
  "c#": { slug: "csharp" },
  csharp: { slug: "csharp" },
  c: { slug: "c" },
  ".net": { slug: "dot-net" },
  dotnet: { slug: "dot-net" },
  html: { slug: "html5" },
  html5: { slug: "html5" },
  css: { slug: "css3" },
  css3: { slug: "css3" },
  js: { slug: "javascript" },
  javascript: { slug: "javascript" },
  ts: { slug: "typescript" },
  typescript: { slug: "typescript" },
  py: { slug: "python" },
  python: { slug: "python" },
  php: { slug: "php" },
  go: { slug: "go" },
  golang: { slug: "go" },
  java: { slug: "java" },
  kotlin: { slug: "kotlin" },
  swift: { slug: "swift" },
  dart: { slug: "dart" },
  rust: { slug: "rust", invertOnDark: true },
  ruby: { slug: "ruby" },
  bash: { slug: "bash", invertOnDark: true },
  shell: { slug: "bash", invertOnDark: true },

  // Frameworks & Libraries
  laravel: { slug: "laravel" },
  flutter: { slug: "flutter" },
  react: { slug: "react" },
  reactjs: { slug: "react" },
  "react.js": { slug: "react" },
  "next.js": { slug: "nextjs", invertOnDark: true },
  nextjs: { slug: "nextjs", invertOnDark: true },
  next: { slug: "nextjs", invertOnDark: true },
  "vue.js": { slug: "vuejs" },
  vuejs: { slug: "vuejs" },
  vue: { slug: "vuejs" },
  "node.js": { slug: "nodejs" },
  nodejs: { slug: "nodejs" },
  node: { slug: "nodejs" },
  "tailwind css": { slug: "tailwindcss" },
  tailwindcss: { slug: "tailwindcss" },
  tailwind: { slug: "tailwindcss" },
  bootstrap: { slug: "bootstrap" },
  svelte: { slug: "svelte" },
  angular: { slug: "angular" },
  express: { slug: "express", invertOnDark: true },
  "express.js": { slug: "express", invertOnDark: true },
  nestjs: { slug: "nestjs" },
  "nest.js": { slug: "nestjs" },
  fastapi: { slug: "fastapi" },
  flask: { slug: "flask", invertOnDark: true },
  django: { slug: "django", variant: "plain" },
  spring: { slug: "spring" },
  "spring boot": { slug: "spring" },
  "scikit-learn": { slug: "scikitlearn" },
  scikitlearn: { slug: "scikitlearn" },
  sklearn: { slug: "scikitlearn" },
  tensorflow: { slug: "tensorflow" },
  pytorch: { slug: "pytorch" },
  graphql: { slug: "graphql", variant: "plain" },
  prisma: { slug: "prisma", invertOnDark: true },

  // Databases & BaaS
  mysql: { slug: "mysql" },
  postgres: { slug: "postgresql" },
  postgresql: { slug: "postgresql" },
  mongo: { slug: "mongodb" },
  mongodb: { slug: "mongodb" },
  redis: { slug: "redis" },
  mariadb: { slug: "mariadb" },
  sqlite: { slug: "sqlite" },
  firebase: { slug: "firebase" },
  supabase: { slug: "supabase" },

  // DevOps, Cloud, OS & Tools
  docker: { slug: "docker" },
  k8s: { slug: "kubernetes" },
  kubernetes: { slug: "kubernetes" },
  aws: { slug: "amazonwebservices", variant: "original-wordmark" },
  gcp: { slug: "googlecloud" },
  "google cloud": { slug: "googlecloud" },
  nginx: { slug: "nginx" },
  linux: { slug: "linux" },
  ubuntu: { slug: "ubuntu" },
  debian: { slug: "debian" },
  arch: { slug: "archlinux" },
  archlinux: { slug: "archlinux" },
  "arch linux": { slug: "archlinux" },
  git: { slug: "git" },
  github: { slug: "github", invertOnDark: true },
  gitlab: { slug: "gitlab" },
  "ci/cd": { slug: "githubactions" },
  "github actions": { slug: "githubactions" },
  vercel: { slug: "vercel", invertOnDark: true },
  "vs code": { slug: "vscode" },
  vscode: { slug: "vscode" },
  figma: { slug: "figma" },
  postman: { slug: "postman" },
};

function normalizeKey(skillName: string): string {
  return skillName.trim().toLowerCase().replace(/\s+/g, " ");
}

function isNetworkingSkill(skillName: string): boolean {
  const lower = normalizeKey(skillName);
  return (
    lower === "networking" ||
    lower === "network" ||
    lower.includes("networking")
  );
}

export function getSkillIconMeta(skillName: string): {
  url: string | null;
  invertOnDark: boolean;
} {
  const key = normalizeKey(skillName);
  if (!key || isNetworkingSkill(key)) {
    return { url: null, invertOnDark: false };
  }

  const direct = SKILL_ICON_MAP[key];
  if (direct) {
    const variant = direct.variant ?? "original";
    return {
      url: `${DEVICON_BASE}/${direct.slug}/${direct.slug}-${variant}.svg`,
      invertOnDark: Boolean(direct.invertOnDark),
    };
  }

  const compactSlug = key.replace(/[^a-z0-9]/g, "");
  if (!compactSlug) {
    return { url: null, invertOnDark: false };
  }

  const compactMatch = SKILL_ICON_MAP[compactSlug];
  if (compactMatch) {
    const variant = compactMatch.variant ?? "original";
    return {
      url: `${DEVICON_BASE}/${compactMatch.slug}/${compactMatch.slug}-${variant}.svg`,
      invertOnDark: Boolean(compactMatch.invertOnDark),
    };
  }

  return {
    url: `${DEVICON_BASE}/${compactSlug}/${compactSlug}-original.svg`,
    invertOnDark: false,
  };
}

export function getSkillIconUrl(skillName: string): string | null {
  return getSkillIconMeta(skillName).url;
}

export function SkillIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (isNetworkingSkill(name)) {
    return (
      <Network
        className={cn("h-4 w-4 shrink-0 text-[#4ADE80]", className)}
        strokeWidth={1.85}
      />
    );
  }

  const { url, invertOnDark } = getSkillIconMeta(name);

  if (!url || failed) {
    return (
      <Code2
        className={cn("h-4 w-4 shrink-0 text-[#34D399]", className)}
        strokeWidth={1.85}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(
        "h-4 w-4 shrink-0 object-contain",
        invertOnDark && "brightness-0 invert",
        className
      )}
    />
  );
}
