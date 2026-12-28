import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import ContactSection from "@/features/messages/components/ContactSection";
import HeroSection from "@/features/profile/components/HeroSection";
import ProjectSection from "@/features/projects/components/ProjectSection";
import TechStackSection from "@/features/tech-stack/components/TechStackSection";
import { getFeaturedProject } from "@/features/projects/services/project.service";
import { getTechStack } from "@/features/tech-stack/services/tech-stack.service";
import { getQueryClient } from "@/lib/query/query-client";
import { QUERY_KEY } from "@/shared/constants/query.constant";
import { getProfileInfo } from "@/features/profile/services/profile.service";

export default async function Home() {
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
      queryKey: [QUERY_KEY.CORE_TECH_STACK],
      queryFn: async () => {
        const res = await getTechStack(true);
        if (!res.success) throw new Error(res.error);
        return res.data;
      },
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEY.FEATURED_PROJECT],
      queryFn: async () => {
        const res = await getFeaturedProject();
        if (!res.success) throw new Error(res.error);
        return res.data;
      },
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div>
        <HeroSection />
        <TechStackSection variant="home" />
        <ProjectSection />
        <ContactSection />
      </div>
    </HydrationBoundary>
  );
}
