"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetStats } from "../hooks/useGetStats";
import AdminStateBox from "./AdminStateBox";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export default function ProjectsCategoryChart() {
  const { data, isLoading, isError, refetch } = useGetStats();
  const categories = data?.projectsByCategory ?? [];
  const totalProjects =
    data?.totalProjects ??
    categories.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="flex h-full flex-col border-2 border-border bg-card shadow-retro p-5 rounded-none space-y-5">
      {/* Header */}
      <div className="border-b-2 border-border pb-4 space-y-1">
        <h3 className="font-chillax text-lg font-extrabold uppercase tracking-wide text-foreground leading-none">
          Projects by Category
        </h3>
        <p className="text-sm font-serif text-muted-foreground">
          {isLoading
            ? "Loading distribution..."
            : `${totalProjects.toLocaleString("en-US")} total projects`}
        </p>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-4">
          <Skeleton className="size-44 rounded-full border-2 border-border" />
          <div className="w-full space-y-2">
            <Skeleton className="h-8 w-full rounded-none border-2 border-border" />
            <Skeleton className="h-8 w-full rounded-none border-2 border-border" />
          </div>
        </div>
      ) : isError || !data ? (
        <AdminStateBox
          variant="error"
          title="Failed to load categories"
          description="Something went wrong while fetching project distribution."
          onRetry={() => refetch()}
        />
      ) : categories.length === 0 ? (
        <AdminStateBox
          variant="empty"
          title="No projects yet"
          description="Project category distribution will appear here once you add projects."
        />
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          {/* Donut Chart */}
          <div className="relative h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="var(--border)"
                  strokeWidth={2}
                >
                  {categories.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "2px solid var(--border)",
                    borderRadius: "0px",
                    boxShadow: "2px 2px 0px 0px #000000",
                    fontSize: "12px",
                    fontFamily: "var(--font-mono)",
                  }}
                  formatter={(value, name) => [`${value} projects`, String(name)]}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Total Label */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-chillax text-2xl font-extrabold leading-none text-foreground tabular-nums">
                {totalProjects}
              </span>
              <span className="mt-1 text-[10px] font-sans font-bold uppercase tracking-wider text-muted-foreground">
                Projects
              </span>
            </div>
          </div>

          {/* Legend */}
          <ul className="border-t-2 border-border pt-4 space-y-2">
            {categories.map((item, index) => {
              const percent =
                totalProjects > 0
                  ? Math.round((item.value / totalProjects) * 100)
                  : 0;
              return (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-2 border-2 border-border bg-background px-3 py-1.5 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="size-3 shrink-0 border-2 border-border"
                      style={{
                        backgroundColor:
                          CHART_COLORS[index % CHART_COLORS.length],
                      }}
                    />
                    <span className="font-serif font-bold text-foreground truncate">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-mono text-muted-foreground shrink-0 tabular-nums">
                    {item.value} ({percent}%)
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
