export const STORAGE = {
  BUCKET_NAME: "portfolio-assets",
  MAX_IMAGE_SIZE: 2 * 1024 * 1024,
  MAX_PDF_SIZE: 5 * 1024 * 1024,
  ALLOWED_MIME_TYPES: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "application/pdf",
  ],
  ALLOWED_FOLDERS: ["avatars", "resumes", "certificates", "projects"],
} as const;

export type StorageFolder = (typeof STORAGE.ALLOWED_FOLDERS)[number];
