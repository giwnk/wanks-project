"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "../services/analytics.action";

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    const storageKey = `pv:${pathname}`;

    try {
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Skip deduplication if sessionStorage is unavailable
    }

    void trackPageView({
      path: pathname,
      referrer: document.referrer || undefined,
    });
  }, [pathname]);

  return null;
}
