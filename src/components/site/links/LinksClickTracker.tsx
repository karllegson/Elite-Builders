"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent } from "@/lib/site/analytics";

/** Sends a GA4 `links_page_click` event naming the button, so you can see which links ad visitors use. */
export default function LinksClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[data-links-label]");
      if (!link) {
        return;
      }

      trackAnalyticsEvent("links_page_click", {
        link_label: link.dataset.linksLabel ?? "",
        link_url: link.getAttribute("href") ?? "",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
