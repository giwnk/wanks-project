"use server";

import {
  ActionResponse,
  DashboardStats,
  RecentMessageItem,
  TrafficAnalytics,
  TrafficRangeDays,
} from "@/shared/types";
import { MESSAGES } from "@/shared/constants/message.constant";
import { MESSAGE_STATUS } from "@/shared/constants/status.constant";
import { getSupabase } from "@/lib/supabase/get-supabase";
import { ensureAdminAccess } from "../lib/admin-auth";

export async function getStatsDashboard(): Promise<
  ActionResponse<DashboardStats>
> {
  try {
    const authError = await ensureAdminAccess<DashboardStats>();
    if (authError) return authError;

    const supabase = await getSupabase();

    const [projectsRes, certificatesRes, experiencesRes, messagesRes] =
      await Promise.all([
        supabase.from("projects").select("category", { count: "exact" }),
        supabase
          .from("certificates")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("experiences")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("status", MESSAGE_STATUS.UNREAD),
      ]);

    const firstError =
      projectsRes.error ||
      certificatesRes.error ||
      experiencesRes.error ||
      messagesRes.error;

    if (firstError) {
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    const categoriesMap = new Map<string, number>();

    for (const row of projectsRes.data ?? []) {
      const category = row.category?.trim() || "Uncategorized";
      const currentCount = categoriesMap.get(category) ?? 0;
      categoriesMap.set(category, currentCount + 1);
    }

    const projectsByCategory = Array.from(
      categoriesMap.entries(),
      ([name, value]) => ({ name, value }),
    ).sort((a, b) => b.value - a.value);

    return {
      success: true,
      data: {
        projectsByCategory,
        totalProjects: projectsRes.count ?? 0,
        totalCertificates: certificatesRes.count ?? 0,
        totalExperiences: experiencesRes.count ?? 0,
        unreadMessages: messagesRes.count ?? 0,
      },
      message: MESSAGES.SUCCESS.DEFAULT,
    };
  } catch (error) {
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

export async function getRecentMessage(): Promise<
  ActionResponse<RecentMessageItem[]>
> {
  try {
    const authError = await ensureAdminAccess<RecentMessageItem[]>();
    if (authError) return authError;

    const supabase = await getSupabase();

    const { data, error } = await supabase
      .from("messages")
      .select("id, sender_name, sender_email, subject, status, created_at")
      .eq("status", MESSAGE_STATUS.UNREAD)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) {
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    if (!data) {
      return {
        success: false,
        error: MESSAGES.ERROR.NOT_FOUND,
      };
    }

    return {
      success: true,
      data: data as RecentMessageItem[],
      message: MESSAGES.SUCCESS.DEFAULT,
    };
  } catch (error) {
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

export async function getTrafficAnalytics(
  days: TrafficRangeDays = 7,
): Promise<ActionResponse<TrafficAnalytics>> {
  try {
    const authError = await ensureAdminAccess<TrafficAnalytics>();
    if (authError) return authError;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (days - 1));
    startDate.setHours(0, 0, 0, 0);

    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from("page_views")
      .select("path, project_slug, created_at")
      .gte("created_at", startDate.toISOString())
      .order("created_at", { ascending: true });

    if (error) {
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    const rows = data ?? [];
    const dailyMap = new Map<string, number>();
    const pageMap = new Map<string, number>();

    for (let i = 0; i < days; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      dailyMap.set(key, 0);
    }

    for (const row of rows) {
      const key = new Date(row.created_at).toISOString().slice(0, 10);
      if (dailyMap.has(key)) {
        dailyMap.set(key, (dailyMap.get(key) ?? 0) + 1);
      }

      const pathKey = row.path?.trim() || "/";
      pageMap.set(pathKey, (pageMap.get(pathKey) ?? 0) + 1);
    }

    const labelFormatter = new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "short",
    });

    const daily = Array.from(dailyMap.entries()).map(([date, views]) => ({
      date,
      label: labelFormatter.format(new Date(`${date}T00:00:00`)),
      views,
    }));

    const topPages = Array.from(pageMap.entries(), ([path, views]) => ({
      path,
      views,
    }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);

    return {
      success: true,
      data: {
        totalViews: rows.length,
        daily,
        topPages,
      },
      message: MESSAGES.SUCCESS.DEFAULT,
    };
  } catch (error) {
    console.error("Failed to fetch traffic analytics:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
