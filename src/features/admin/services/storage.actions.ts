"use server";

import { MESSAGES } from "@/shared/constants/message.constant";
import { STORAGE, StorageFolder } from "@/shared/constants/storage.constant";
import { ActionResponse } from "@/shared/types";
import { ensureAdminAccess } from "../lib/admin-auth";
import { getSupabase } from "@/lib/supabase/get-supabase";

export async function uploadFileMedia(
  formData: FormData,
  folder: StorageFolder,
): Promise<ActionResponse<{ url: string; path: string }>> {
  try {
    const authError = await ensureAdminAccess<{ url: string; path: string }>();
    if (authError) return authError;

    // 1. Validasi folder tujuan
    if (!STORAGE.ALLOWED_FOLDERS.includes(folder)) {
      return {
        success: false,
        error: MESSAGES.ERROR.BAD_REQUEST,
      };
    }

    // 2. Validasi file ada & tidak kosong
    const rawFile = formData.get("file");
    if (!(rawFile instanceof File) || rawFile.size === 0) {
      return {
        success: false,
        error: MESSAGES.VALIDATION.REQUIRED("File"),
      };
    }

    // 3. Validasi MIME type
    const allowedMimeTypes: readonly string[] = STORAGE.ALLOWED_MIME_TYPES;
    if (!allowedMimeTypes.includes(rawFile.type)) {
      return {
        success: false,
        error:
          "Format file tidak didukung. Gunakan JPG, PNG, WebP, AVIF, atau PDF.",
      };
    }

    // 4. Validasi ukuran file (PDF maks 5MB, gambar maks 2MB)
    const isPdf = rawFile.type === "application/pdf";
    const maxSize = isPdf ? STORAGE.MAX_PDF_SIZE : STORAGE.MAX_IMAGE_SIZE;
    if (rawFile.size > maxSize) {
      return {
        success: false,
        error: isPdf
          ? "Ukuran file PDF maksimal 5 MB."
          : "Ukuran gambar maksimal 2 MB.",
      };
    }

    const extMap: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif",
      "application/pdf": "pdf",
    };
    const ext =
      extMap[rawFile.type] ??
      rawFile.name.split(".").pop()?.toLowerCase() ??
      "bin";
    const filePath = `${folder}/${crypto.randomUUID()}.${ext}`;

    const supabase = await getSupabase();
    const { error: uploadError } = await supabase.storage
      .from(STORAGE.BUCKET_NAME)
      .upload(filePath, rawFile, {
        upsert: false,
        contentType: rawFile.type,
      });

    if (uploadError) {
      console.error("Supabase storage upload error:", uploadError.message);
      return {
        success: false,
        error: MESSAGES.ERROR.DEFAULT,
      };
    }

    const { data: publicUrlData } = supabase.storage
      .from(STORAGE.BUCKET_NAME)
      .getPublicUrl(filePath);

    return {
      success: true,
      data: {
        url: publicUrlData.publicUrl,
        path: filePath,
      },
      message: MESSAGES.SUCCESS.DEFAULT,
    };
  } catch (error) {
    console.error("Failed to upload file media:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

export async function deleteAdminFile(
  path: string,
): Promise<ActionResponse<null>> {
  try {
    const authError = await ensureAdminAccess<null>();
    if (authError) return authError;

    const cleanPath = path?.trim();
    if (!cleanPath) {
      return {
        success: false,
        error: MESSAGES.VALIDATION.REQUIRED("Path file"),
      };
    }

    const supabase = await getSupabase();
    const { error } = await supabase.storage
      .from(STORAGE.BUCKET_NAME)
      .remove([cleanPath]);

    if (error) {
      console.error("Supabase storage delete error:", error.message);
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
    console.error("Failed to delete file media:", error);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
