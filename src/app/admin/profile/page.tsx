import { Suspense } from "react";
import { ProfileEditorForm } from "@/components/admin/ProfileEditorForm";
import { getAdminProfile } from "@/lib/data/admin";

async function ProfileLoader() {
  const profile = await getAdminProfile();
  return <ProfileEditorForm initialProfile={profile} />;
}

export default function AdminProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Profile &amp; Capabilities
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Profile &amp; Skills
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Manage portrait media, resume PDF, social channels, and skill indicators.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-96 rounded-2xl border border-white/10 bg-[#0B1222]" />
        }
      >
        <ProfileLoader />
      </Suspense>
    </div>
  );
}
