import { createClient } from "@/lib/supabase/client";

const BUCKET_NAME = "portfolio-assets";

const IMAGE_OBJECT_KEYS = ["url", "image_url", "src", "path", "image"] as const;
const GALLERY_CONTAINER_KEYS = [
  "images",
  "urls",
  "gallery",
  "gallery_urls",
  "items",
] as const;

/**
 * Mengubah path relatif (misal: "avatar/profile.jpg") menjadi Public URL Supabase CDN
 */
export function getStorageUrl(path: unknown): string {
  if (typeof path !== "string") return "";
  const trimmed = path.trim();
  if (!trimmed) return "";

  // Jika sudah berupa URL lengkap (http/https/data) atau local asset path, langsung kembalikan
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }

  const supabase = createClient();
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(trimmed);
  return data.publicUrl;
}

/**
 * Menormalkan data galeri dari berbagai format Supabase (`text`, `jsonb` array/object, atau JSON string)
 */
export function parseGalleryImages(raw: unknown): string[] {
  if (!raw) return [];

  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return [];

    if (
      (trimmed.startsWith("[") && trimmed.endsWith("]")) ||
      (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith('"') && trimmed.endsWith('"'))
    ) {
      try {
        return parseGalleryImages(JSON.parse(trimmed));
      } catch {
        return [trimmed];
      }
    }

    return [trimmed];
  }

  if (Array.isArray(raw)) {
    return raw.flatMap((item) => parseGalleryImages(item));
  }

  if (typeof raw === "object") {
    const obj = raw as Record<string, unknown>;

    for (const key of IMAGE_OBJECT_KEYS) {
      const value = obj[key];
      if (typeof value === "string" && value.trim()) {
        return [value.trim()];
      }
    }

    for (const key of GALLERY_CONTAINER_KEYS) {
      if (obj[key] !== undefined) {
        const nested = parseGalleryImages(obj[key]);
        if (nested.length > 0) return nested;
      }
    }

    return Object.values(obj).flatMap((val) => parseGalleryImages(val));
  }

  return [];
}

/**
 * Mengambil URL gambar pertama yang valid dari field `text` maupun `jsonb`
 */
export function getFirstStorageImageUrl(raw: unknown): string {
  const images = parseGalleryImages(raw);
  for (const item of images) {
    const url = getStorageUrl(item);
    if (isRenderableImageSrc(url)) {
      return url;
    }
  }
  return "";
}

export function isRenderableImageSrc(src: unknown): src is string {
  if (typeof src !== "string") return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("data:image/")) return true;
  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
