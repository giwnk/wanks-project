import type { Metadata } from "next";

interface BuildMetadataParams {
  title: string;
  description?: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  image,
}: BuildMetadataParams): Metadata {
  const fullTitle = `${title} | Wanks Project`;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
