"use server";

import { ensureAdminAccess } from "@/features/admin/lib/admin-auth";
import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";
import {
  MESSAGE_STATUS,
  MessageStatus,
} from "@/shared/constants/status.constant";
import { ActionResponse, CreateMessagePayload, Message } from "@/shared/types";
import { MessageSchema } from "../types/message.schema";

export async function createPublicMessage(
  payload: CreateMessagePayload,
): Promise<ActionResponse<Message>> {
  try {
    const validatedData = MessageSchema.safeParse(payload);
    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.issues[0]?.message || MESSAGES.ERROR.CREATE,
      };
    }

    const supabase = await getSupabase();
    const { error } = await supabase.from("messages").insert({
      ...validatedData.data,
      status: MESSAGE_STATUS.UNREAD,
    });

    if (error) {
      return {
        success: false,
        error: MESSAGES.CONTACT.ERROR || MESSAGES.ERROR.CREATE,
      };
    }

    return {
      success: true,
      message: MESSAGES.CONTACT.SUCCESS,
    };
  } catch (error) {
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

export async function updateMessageStatus(
  id: string,
  status: MessageStatus,
): Promise<ActionResponse<null>> {
  try {
    const authError = await ensureAdminAccess<null>();
    if (authError) return authError;

    const cleanId = id?.trim();
    const validStatuses: readonly string[] = Object.values(MESSAGE_STATUS);
    if (!cleanId || !validStatuses.includes(status)) {
      return {
        success: false,
        error: MESSAGES.ERROR.BAD_REQUEST,
      };
    }

    const supabase = await getSupabase();
    const { error } = await supabase
      .from("messages")
      .update({ status })
      .eq("id", cleanId);

    if (error) {
      console.error("Failed to update message status:", error.message);
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    return {
      success: true,
      data: null,
      message: MESSAGES.SUCCESS.UPDATE,
    };
  } catch (error) {
    console.error("Error in updateMessageStatus:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

export async function deleteMessage(
  id: string,
): Promise<ActionResponse<null>> {
  try {
    const authError = await ensureAdminAccess<null>();
    if (authError) return authError;

    const cleanId = id?.trim();
    if (!cleanId) {
      return {
        success: false,
        error: MESSAGES.ERROR.BAD_REQUEST,
      };
    }

    const supabase = await getSupabase();
    const { error } = await supabase
      .from("messages")
      .delete()
      .eq("id", cleanId);

    if (error) {
      console.error("Failed to delete message:", error.message);
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    return {
      success: true,
      data: null,
      message: MESSAGES.SUCCESS.DELETE,
    };
  } catch (error) {
    console.error("Error in deleteMessage:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
