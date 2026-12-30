"use server";

import { getSupabase } from "@/lib/supabase/get-supabase";

const EXCLUDED_PREFIXES = ["/admin-dashboard", "/admin-login", "/api"];

interface TrackPageViewInput {
  path: string;
  referrer?: string;
}

export async function trackPageView(input: TrackPageViewInput): Promise<void> {
  try {
    const cleanPath = input.path?.trim().split(/[?#]/)[0] ?? "";

    if (!cleanPath || !cleanPath.startsWith("/")) {
      return;
    }

    if (EXCLUDED_PREFIXES.some((prefix) => cleanPath.startsWith(prefix))) {
      return;
    }

    const projectMatch = cleanPath.match(/^\/projects\/([^/]+)/);
    const projectSlug = projectMatch?.[1] ?? null;

    const cleanReferrer = input.referrer?.trim() || null;

    const supabase = await getSupabase();

    await supabase.from("page_views").insert({
      path: cleanPath,
      project_slug: projectSlug,
      referrer: cleanReferrer,
    });
  } catch (error) {
    // Analytics failure should never break public page rendering
    console.error("Failed to track page view:", error);
  }
}