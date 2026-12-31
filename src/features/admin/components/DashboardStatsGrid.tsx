"use client";

import {
  BriefcaseIcon,
  CertificateIcon,
  EnvelopeSimpleIcon,
  FoldersIcon,
} from "@phosphor-icons/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetStats } from "../hooks/useGetStats";
import AdminStateBox from "./AdminStateBox";
import StatsCard from "./StatsCard";

export default function DashboardStatsGrid() {
  const { data, isLoading, isError, refetch } = useGetStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-32 w-full rounded-none border-2 border-border"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <AdminStateBox
        variant="error"
        title="Failed to load statistics"
        description="Something went wrong while fetching dashboard metrics. Please try again."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 xl:grid-cols-4 gap-4">
      <StatsCard
        title="Total Projects"
        value={data.totalProjects}
        icon={FoldersIcon}
        href="/admin-dashboard/projects"
      />
      <StatsCard
        title="Total Certificates"
        value={data.totalCertificates}
        icon={CertificateIcon}
        href="/admin-dashboard/certificates"
      />
      <StatsCard
        title="Total Experiences"
        value={data.totalExperiences}
        icon={BriefcaseIcon}
        href="/admin-dashboard/experiences"
      />
      <StatsCard
        title="Unread Messages"
        value={data.unreadMessages}
        icon={EnvelopeSimpleIcon}
        href="/admin-dashboard/messages"
        highlight={data.unreadMessages > 0}
        subtitle={
          data.unreadMessages > 0 ? "Needs your reply" : "All caught up"
        }
      />
    </div>
  );
}
