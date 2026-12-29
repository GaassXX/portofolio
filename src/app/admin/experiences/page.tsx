import { Suspense } from "react";
import { ExperiencesManager } from "@/components/admin/ExperiencesManager";
import { getAdminExperiences } from "@/lib/data/admin";

async function ExperiencesLoader() {
  const experiences = await getAdminExperiences();
  return <ExperiencesManager initialExperiences={experiences} />;
}

export default function AdminExperiencesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Career &amp; Academic Log
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Experiences
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Manage work history, internships, academic roles, and timeline display order.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-80 rounded-2xl border border-white/10 bg-[#0B1222]" />
        }
      >
        <ExperiencesLoader />
      </Suspense>
    </div>
  );
}
