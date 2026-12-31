import { Suspense } from "react";
import { CertificatesManager } from "@/components/admin/CertificatesManager";
import { getAdminCertificates } from "@/lib/data/admin";

async function CertificatesLoader() {
  const certificates = await getAdminCertificates();
  return <CertificatesManager initialCertificates={certificates} />;
}

export default function AdminCertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Credentials &amp; Awards
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Certificates
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Kelola daftar sertifikat, unggah gambar sertifikat lokal, dan tautan kredensial.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-80 rounded-2xl border border-white/10 bg-[#0B1222]" />
        }
      >
        <CertificatesLoader />
      </Suspense>
    </div>
  );
}
