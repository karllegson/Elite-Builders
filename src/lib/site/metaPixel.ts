/**
 * Meta Pixel ("Elite Builders IX – Website Pixel"). Pixel IDs are public; they ship in every page.
 * NEXT_PUBLIC_META_PIXEL_ID overrides it, and setting that to "off" disables the pixel.
 */
export const DEFAULT_META_PIXEL_ID = "29143594471978088";

/** Set by the "Do Not Sell or Share" button on /privacy-policy. Per browser, like GPC. */
const OPT_OUT_STORAGE_KEY = "eb-sell-share-opt-out-v1";
const OPT_OUT_CHANGED_EVENT = "eb-sell-share-opt-out-changed";

type MetaStandardEvent = "PageView" | "Lead" | "Contact";

type Fbq = {
  (command: "init", pixelId: string): void;
  (command: "consent", action: "revoke" | "grant"): void;
  (command: "set", key: "autoConfig", value: boolean, pixelId: string): void;
  (command: "track", eventName: MetaStandardEvent, params?: Record<string, string>): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

export function resolveMetaPixelId(): string | null {
  const fromEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  if (fromEnv?.toLowerCase() === "off") {
    return null;
  }
  return fromEnv || DEFAULT_META_PIXEL_ID;
}

/** Global Privacy Control is a legal opt-out of sale/sharing under the CCPA/CPRA. */
export function hasGlobalPrivacyControl(): boolean {
  return typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;
}

function hasSavedOptOut(): boolean {
  try {
    return window.localStorage.getItem(OPT_OUT_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** True when this browser has opted out of sale/sharing, by GPC or by the button. The pixel then never loads. */
export function isOptedOutOfSharing(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return hasGlobalPrivacyControl() || hasSavedOptOut();
}

/** Saves the opt-out and stops an already-loaded pixel from sending anything else. */
export function optOutOfSharing(): void {
  try {
    window.localStorage.setItem(OPT_OUT_STORAGE_KEY, "1");
  } catch {
    // Storage blocked: the revoke below still covers this page view.
  }
  window.fbq?.("consent", "revoke");
  window.dispatchEvent(new Event(OPT_OUT_CHANGED_EVENT));
}

export function subscribeToOptOut(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === OPT_OUT_STORAGE_KEY) {
      onChange();
    }
  };
  window.addEventListener(OPT_OUT_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(OPT_OUT_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Meta's base code. It sends the PageView for this page load; fbevents.js then sends one on each
 * client-side route change by itself (it drops repeat PageViews sent by hand). Safe to call repeatedly.
 */
export function initMetaPixel(pixelId: string): void {
  if (typeof window === "undefined" || !pixelId || window.fbq || isOptedOutOfSharing()) {
    return;
  }

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = window._fbq ?? fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  // No automatic events: Meta would otherwise report every button click (the opt-out button
  // included) and scrape page metadata. We send PageView, Lead and Contact ourselves.
  fbq("set", "autoConfig", false, pixelId);
  fbq("init", pixelId);
  fbq("track", "PageView");
}

export function trackMetaEvent(eventName: MetaStandardEvent): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function" || isOptedOutOfSharing()) {
    return;
  }
  window.fbq("track", eventName);
}
