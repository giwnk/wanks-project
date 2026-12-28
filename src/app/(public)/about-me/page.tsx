import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import Header from "@/components/Header";
import DescriptionSection from "@/features/profile/components/DescriptionSection";
import ExperienceSection from "@/features/experiences/components/ExperienceSection";
import TechStackSection from "@/features/tech-stack/components/TechStackSection";
import EducationSection from "@/features/experiences/components/EducationSection";
import { getExperience } from "@/features/experiences/services/experience.service";
import { getTechStack } from "@/features/tech-stack/services/tech-stack.service";
import { getQueryClient } from "@/lib/query/query-client";
import { buildMetadata } from "@/lib/seo";
import { QUERY_KEY } from "@/shared/constants/query.constant";
import { getProfileInfo } from "@/features/profile/services/profile.service";

export const metadata: Metadata = buildMetadata({
  title: "About Me",
  description:
    "A breakdown of my background, work experience, education, and the technical tools I use.",
});

export default async function AboutMe() {
  const queryClient = getQueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEY.PROFILE],
      queryFn: async () => {
        const res = await getProfileInfo();
        if (!res.success) throw new Error(res.error);
        return res.data;
      },
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEY.TECH_STACK],
      queryFn: async () => {
        const res = await getTechStack();
        if (!res.success) throw new Error(res.error);
        return res.data;
      },
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEY.EXPERIENCE],
      queryFn: async () => {
        const res = await getExperience();
        if (!res.success) throw new Error(res.error);
        return res.data;
      },
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className="my-6 sm:my-8 mx-4 sm:mx-10 lg:mx-20 flex flex-col gap-8 sm:gap-10">
        <Header
          title="About Me"
          subtitle="A breakdown of my background, the tools I use, and my journey so far."
          iconName="IdentificationBadgeIcon"
        />

        <DescriptionSection />
        <ExperienceSection />
        <TechStackSection variant="about" />
        <EducationSection />
      </main>
    </HydrationBoundary>
  );
}
