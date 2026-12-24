import React, { use } from "react";
import Link from "next/link";
import { ProjectDetailView } from "@/features/projects/components/ProjectDetailView";
import { ArrowLeftIcon, WarningIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProjectBySlug } from "@/features/projects/services/project.service";
import { buildMetadata } from "@/lib/seo";

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const res = await getProjectBySlug(slug);

  if (!res.success || !res.data) {
    return buildMetadata({
      title: "Project Not Found",
      description: "The requested project could not be found.",
    });
  }

  return buildMetadata({
    title: res.data.title,
    description: res.data.subtitle || res.data.description,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const res = await getProjectBySlug(slug);

  if (!res.data || !res.success) {
    return (
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="max-w-2xl mx-auto my-12 bg-card border-2 border-border p-8 shadow-retro text-center flex flex-col items-center gap-4">
          <div className="p-3 bg-destructive/20 border-2 border-border text-destructive shadow-retro">
            <WarningIcon size={40} weight="fill" />
          </div>
          <h2 className="font-sans text-2xl font-bold">Project Not Found</h2>
          <p className="font-serif text-sm text-muted-foreground">
            Sorry, project that you search is not found or has been deleted.
          </p>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "default" }),
              "gap-2 border-2 border-border shadow-retro hover-retro-lift font-mono text-xs font-bold mt-2",
            )}
          >
            <ArrowLeftIcon size={16} weight="bold" />
            <span>Kembali ke Daftar Project</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
        <ProjectDetailView project={res.data} />
    </main>
  );
}
