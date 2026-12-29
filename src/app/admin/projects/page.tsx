import { Suspense } from "react";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { getAdminProjects } from "@/lib/data/admin";

async function ProjectsLoader() {
  const projects = await getAdminProjects();
  return <ProjectsManager initialProjects={projects} />;
}

export default function AdminProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Portfolio Registry
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Projects
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Publish case studies, upload architecture diagrams &amp; PDFs, and track progress.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-80 rounded-2xl border border-white/10 bg-[#0B1222]" />
        }
      >
        <ProjectsLoader />
      </Suspense>
    </div>
  );
}
