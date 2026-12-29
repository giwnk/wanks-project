"use server"
import { ActionResponse, DashboardStats, RecentMessageItem } from "@/shared/types";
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
        supabase.from("projects").select("*", { count: "exact", head: true }),
        supabase
          .from("certificates")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("experiences")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("status", MESSAGE_STATUS.UNREAD)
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

    return {
      success: true,
      data: {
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
