"use server";
import { ensureAdminAccess } from "@/features/admin/lib/admin-auth";
import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";
import { ActionResponse, AdminMessageParams, Message } from "@/shared/types";

export async function getAdminMessages(
  params: AdminMessageParams = {},
): Promise<ActionResponse<Message[]>> {
  try {
    const authError = await ensureAdminAccess<Message[]>();
    if (authError) return authError;

    const supabase = await getSupabase();

    let query = supabase
      .from("messages")
      .select(
        "id, sender_name, sender_email, subject, message_body, status, created_at",
      )
      .order("created_at", { ascending: false });

    if (params.status && params.status !== "all") {
      query = query.eq("status", params.status);
    }

    if (params.search?.trim()) {
      const keyword = params.search.trim().replace(/,/g, " ");
      query = query.or(
        `sender_name.ilike.%${keyword}%,sender_email.ilike.%${keyword}%,subject.ilike.%${keyword}%`,
      );
    }

    const { data, error } = await query;

    if (error) {
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    return {
      success: true,
      data: (data ?? []) as Message[],
      message: MESSAGES.SUCCESS.DEFAULT,
    };
  } catch (error) {
    console.error("Failed to fetch admin messages:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
