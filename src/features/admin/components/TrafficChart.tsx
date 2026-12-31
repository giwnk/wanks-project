"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { TrafficRangeDays } from "@/shared/types";
import { useGetTraffic } from "../hooks/useGetTraffic";
import AdminStateBox from "./AdminStateBox";

const RANGE_OPTIONS: TrafficRangeDays[] = [7, 30, 90];

export default function TrafficChart() {
  const [days, setDays] = useState<TrafficRangeDays>(7);
  const { data, isLoading, isError, refetch } = useGetTraffic(days);

  return (
    <section className="border-2 border-border bg-card shadow-retro p-5 rounded-none space-y-5">
      {/* Header & Range Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b-2 border-border pb-4">
        <div className="space-y-1">
          <h3 className="font-chillax text-lg font-extrabold uppercase tracking-wide text-foreground leading-none">
            Visitor Traffic
          </h3>
          <p className="text-xs font-mono text-muted-foreground">
            {isLoading
              ? "Loading traffic metrics..."
              : `${(data?.totalViews ?? 0).toLocaleString("en-US")} views in the last ${days} days`}
          </p>
        </div>

        <div className="inline-flex items-center border-2 border-border bg-background shadow-retro self-start sm:self-auto">
          {RANGE_OPTIONS.map((option, index) => {
            const isActive = days === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setDays(option)}
                className={cn(
                  "px-3 py-1.5 text-xs font-sans font-bold uppercase transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  index > 0 && "border-l-2 border-border",
                )}
              >
                {option}D
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart Area */}
      {isLoading ? (
        <Skeleton className="h-60 w-full rounded-none border-2 border-border" />
      ) : isError || !data ? (
        <AdminStateBox
          variant="error"
          title="Failed to load traffic"
          description="Something went wrong while fetching visitor analytics."
          onRetry={() => refetch()}
        />
      ) : data.totalViews === 0 ? (
        <AdminStateBox
          variant="empty"
          title="No visitor data yet"
          description="Public page views will appear here automatically."
        />
      ) : (
        <>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data.daily}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  strokeOpacity={0.2}
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={{ stroke: "var(--border)", strokeWidth: 2 }}
                  minTickGap={days === 90 ? 36 : days === 30 ? 20 : 4}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "2px solid var(--border)",
                    borderRadius: "0px",
                    boxShadow: "2px 2px 0px 0px #000000",
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                  }}
                  labelStyle={{
                    fontWeight: 700,
                    color: "var(--foreground)",
                    marginBottom: "2px",
                  }}
                  formatter={(value) => [`${value} views`, "Traffic"]}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="var(--foreground)"
                  strokeWidth={2}
                  fill="var(--chart-1)"
                  fillOpacity={0.35}
                  activeDot={{
                    r: 5,
                    fill: "var(--primary)",
                    stroke: "var(--border)",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Top 5 Pages */}
          <div className="border-t-2 border-border pt-4 space-y-2.5">
            <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
              Top 5 Pages
            </p>
            <ul className="space-y-2">
              {data.topPages.map((page) => (
                <li
                  key={page.path}
                  className="flex items-center justify-between gap-3 border-2 border-border bg-background px-3 py-2"
                >
                  <span className="font-mono text-xs text-foreground truncate">
                    {page.path}
                  </span>
                  <Badge variant="accent" className="shrink-0 tabular-nums">
                    {page.views.toLocaleString("en-US")} views
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
