import type { Metadata } from "next";
import { ProjectsPageClient } from "@/features/projects/components/ProjectsPageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "A collection of web applications, client work, and interface experiments.",
});

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
