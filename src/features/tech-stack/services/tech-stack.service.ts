import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";
import { ActionResponse, CoreTechStack } from "@/shared/types";

export async function getTechStack(
  coreOnly = false,
): Promise<ActionResponse<CoreTechStack[]>> {
  try {
    const supabase = await getSupabase();
    let query = supabase.from("tags").select("*");

    if (coreOnly) {
      query = query.eq("is_core", true);
    } else {
      query = query.order("is_core", { ascending: false });
    }

    const { data, error } = await query;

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
      message: MESSAGES.SUCCESS.DEFAULT,
      data: data as CoreTechStack[],
    };
  } catch (err) {
    console.error("--> Catch Error in getTechStack:", err);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
