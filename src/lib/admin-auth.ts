import { getCurrentAdmin } from "@/features/admin/services/auth.service";
import { MESSAGES } from "@/shared/constants/message.constant";
import { ActionResponse } from "@/shared/types";

export async function ensureAdminAccess<T>(): Promise<ActionResponse<T> | null> {
  const adminRes = await getCurrentAdmin();

  if (!adminRes.success || !adminRes.data) {
    const isForbidden = adminRes.error === MESSAGES.ERROR.FORBIDDEN;
    return {
      success: false,
      error: isForbidden
        ? MESSAGES.ERROR.FORBIDDEN
        : MESSAGES.ERROR.UNAUTHORIZED,
      statusCode: isForbidden ? 403 : 401,
    };
  }

  return null;
}