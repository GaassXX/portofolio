import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailClient } from "@/components/public/ProjectDetailClient";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/data/portfolio";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

function ProjectDetailSkeleton() {
  return (
    <div className="pt-32 pb-24 lg:pt-36">
      <div className="mx-auto max-w-5xl px-6">
        <div className="h-4 w-36 rounded bg-emerald-500/10" />
        <div className="mt-6 h-12 w-3/4 rounded bg-emerald-500/10" />
        <div className="mt-8 aspect-video w-full rounded-3xl border border-emerald-500/15 bg-[#0C2117]" />
      </div>
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}

export default function ProjectDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailContent params={props.params} />
    </Suspense>
  );
}
