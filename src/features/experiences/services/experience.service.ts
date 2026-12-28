import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";
import { ActionResponse, Experience } from "@/shared/types";

export async function getExperience(): Promise<ActionResponse<Experience[]>> {
  try {
    const supabase = await getSupabase();
    const { data, error } = await supabase.from("experiences").select("*");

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
      data: data as Experience[],
    };
  } catch (err) {
    console.error("--> Catch Error in getExperience:", err);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
