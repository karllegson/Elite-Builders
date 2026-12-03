import {
  readAnalyticsSettings,
  resolveGaMeasurementId,
  type AnalyticsSettings,
} from "@/lib/admin/analyticsSettings";
import { sendSiteAnalyticsEvent } from "@/lib/analytics/client";
import type { SiteAnalyticsEventType } from "@/lib/analytics/types";

type GtagCommand = "config" | "event" | "js";

type Gtag = {
  (command: "js", date: Date): void;
  (command: "config", measurementId: string, params?: Record<string, unknown>): void;
  (command: "event", eventName: string, params?: Record<string, unknown>): void;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function getAnalyticsSettings(): AnalyticsSettings {
  return readAnalyticsSettings();
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") {
    return;
  }

  // Sent once per form, after a successful submit (see ContactForm); the admin setting can turn it off.
  if (eventName === "estimate_form_submit" && !readAnalyticsSettings().trackEstimateForms) {
    return;
  }

  const pagePath =
    typeof params?.page_path === "string" ? params.page_path : window.location.pathname;

  const metadata: Record<string, string> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (key !== "page_path") {
        metadata[key] = String(value);
      }
    }
  }

  const firstPartyType = eventName as SiteAnalyticsEventType;
  if (
    firstPartyType === "phone_click" ||
    firstPartyType === "estimate_form_submit" ||
    firstPartyType === "outbound_link"
  ) {
    void sendSiteAnalyticsEvent({
      eventType: firstPartyType,
      pagePath,
      metadata,
      referrer: document.referrer || undefined,
    });
  }

  if (typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, params);
}

let gaPageViewSent = false;

export function trackPageView(pagePath: string): void {
  if (typeof window === "undefined") {
    return;
  }

  void sendSiteAnalyticsEvent({
    eventType: "page_view",
    pagePath,
    referrer: document.referrer || undefined,
  });

  // GA4 gets one page view per full page load, sent here. Client-side route changes are counted
  // by GA4 itself (Enhanced Measurement: "Page changes based on browser history events", on for
  // this property), so sending them here too would count each one twice.
  if (gaPageViewSent) {
    return;
  }

  const measurementId = resolveGaMeasurementId();
  if (measurementId && typeof window.gtag === "function") {
    gaPageViewSent = true;
    window.gtag("event", "page_view", {
      page_location: window.location.href,
      page_title: document.title,
      send_to: measurementId,
    });
  }
}

export function initGoogleAnalytics(measurementId: string): void {
  if (typeof window === "undefined" || !measurementId) {
    return;
  }

  if (typeof window.gtag !== "function") {
    const dataLayer = (window.dataLayer = window.dataLayer || []);
    // gtag.js only processes `arguments` objects, not arrays: keep this a regular function.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    } as Gtag;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    window.gtag("js", new Date());
  }

  // No automatic page view here: trackPageView sends the one for this page load.
  window.gtag("config", measurementId, { send_page_view: false });
}

export function initMicrosoftClarity(projectId: string): void {
  if (typeof window === "undefined" || !projectId) {
    return;
  }

  if (document.querySelector(`script[data-clarity-id="${projectId}"]`)) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  script.setAttribute("data-clarity-id", projectId);
  document.head.appendChild(script);
}
