"use client";

import DashboardStatsGrid from "./DashboardStatsGrid";
import ProfileSummaryCard from "./ProfileSummaryCard";
import ProjectsCategoryChart from "./ProjectsCategoryChart";
import RecentMessagesCard from "./RecentMessagesCard";
import TrafficChart from "./TrafficChart";

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Row 1: 4 KPI Stats Cards */}
      <DashboardStatsGrid />

      {/* Row 2: Visitor Traffic (8 cols) + Projects by Category Donut (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <TrafficChart />
        </div>
        <div className="lg:col-span-4">
          <ProjectsCategoryChart />
        </div>
      </div>

      {/* Row 3: Recent Unread Messages (7 cols) + Profile Readiness & Quick Actions (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <RecentMessagesCard />
        </div>
        <div className="lg:col-span-5">
          <ProfileSummaryCard />
        </div>
      </div>
    </div>
  );
}
