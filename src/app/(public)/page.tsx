import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import ContactSection from "@/features/home/components/ContactSection";
import HeroSection from "@/features/home/components/HeroSection";
import ProjectSection from "@/features/home/components/ProjectSection";
import TechStackSection from "@/features/home/components/TechStackSection";
import {
  getFeaturedProject,
  getProfileInfo,
  getTechStack,
} from "@/features/home/services/home.service";
import { getQueryClient } from "@/lib/query/query-client";
import { QUERY_KEY } from "@/shared/constants/query.constant";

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
        const res = await getTechStack();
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
        <TechStackSection />
        <ProjectSection />
        <ContactSection />
      </div>
    </HydrationBoundary>
  );
}
