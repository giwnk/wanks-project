"use server";

import { ActionResponse, CreateMessagePayload, Message } from "@/shared/types";
import { MessageSchema } from "../types/message.schema";
import { MESSAGE_STATUS } from "@/shared/constants/status.constant";
import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";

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
