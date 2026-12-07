"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ANALYTICS_SETTINGS_CHANGED_EVENT,
  readAnalyticsSettings,
  resolveClarityProjectId,
  resolveGaMeasurementId,
} from "@/lib/admin/analyticsSettings";
import {
  initGoogleAnalytics,
  initMicrosoftClarity,
  trackAnalyticsEvent,
  trackPageView,
} from "@/lib/site/analytics";
import {
  initMetaPixel,
  resolveMetaPixelId,
  trackMetaEvent,
} from "@/lib/site/metaPixel";

function applyAnalyticsScripts(): () => void {
  const settings = readAnalyticsSettings();
  const measurementId = resolveGaMeasurementId(settings);
  const clarityId = resolveClarityProjectId(settings);

  if (measurementId) {
    initGoogleAnalytics(measurementId);
  }

  if (clarityId) {
    initMicrosoftClarity(clarityId);
  }

  const metaPixelId = resolveMetaPixelId();
  if (metaPixelId) {
    initMetaPixel(metaPixelId);
  }

  const onContactLinkClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement | null)?.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (link) {
      trackMetaEvent("Contact");
    }
  };

  const onPhoneClick = (event: MouseEvent) => {
    if (!settings.trackPhoneClicks) {
      return;
    }

    const link = (event.target as HTMLElement | null)?.closest('a[href^="tel:"]');
    if (!link) {
      return;
    }

    trackAnalyticsEvent("phone_click", {
      link_url: link.getAttribute("href") ?? "",
      page_path: window.location.pathname,
    });
  };

  const onOutboundClick = (event: MouseEvent) => {
    if (!settings.trackOutboundLinks) {
      return;
    }

    const link = (event.target as HTMLElement | null)?.closest('a[href^="http"]');
    if (!(link instanceof HTMLAnchorElement)) {
      return;
    }

    if (link.hostname === window.location.hostname) {
      return;
    }

    trackAnalyticsEvent("outbound_link", {
      link_url: link.href,
      page_path: window.location.pathname,
    });
  };

  document.addEventListener("click", onPhoneClick);
  document.addEventListener("click", onContactLinkClick);
  document.addEventListener("click", onOutboundClick);

  return () => {
    document.removeEventListener("click", onPhoneClick);
    document.removeEventListener("click", onContactLinkClick);
    document.removeEventListener("click", onOutboundClick);
  };
}

export default function SiteAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    let cleanup = applyAnalyticsScripts();

    const refresh = () => {
      cleanup();
      cleanup = applyAnalyticsScripts();
    };

    window.addEventListener(ANALYTICS_SETTINGS_CHANGED_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      cleanup();
      window.removeEventListener(ANALYTICS_SETTINGS_CHANGED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) {
      return;
    }

    const query = searchParams.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    if (lastTrackedPath.current === pagePath) {
      return;
    }

    lastTrackedPath.current = pagePath;
    trackPageView(pagePath);
  }, [pathname, searchParams]);

  return null;
}
