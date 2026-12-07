"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  hasGlobalPrivacyControl,
  isOptedOutOfSharing,
  optOutOfSharing,
  subscribeToOptOut,
} from "@/lib/site/metaPixel";

type OptOutState = "unknown" | "available" | "saved" | "gpc";

function readState(): OptOutState {
  if (hasGlobalPrivacyControl()) {
    return "gpc";
  }
  return isOptedOutOfSharing() ? "saved" : "available";
}

/** The "Do Not Sell or Share My Personal Information" control on /privacy-policy. */
export default function SellShareOptOut() {
  const state = useSyncExternalStore<OptOutState>(subscribeToOptOut, readState, () => "unknown");

  if (state === "gpc" || state === "saved") {
    return (
      <p role="status" className="flex items-start gap-2 font-semibold text-green-700">
        <CheckCircle2 size={20} aria-hidden className="mt-0.5 shrink-0" />
        {state === "gpc"
          ? "Your browser is sending a Global Privacy Control signal, so this browser is already opted out."
          : "You are opted out on this browser. The Site no longer sends your activity to Meta."}
      </p>
    );
  }

  return (
    <p>
      <button
        type="button"
        onClick={optOutOfSharing}
        disabled={state === "unknown"}
        className="btn btn-primary"
      >
        Opt out of selling and sharing
      </button>
    </p>
  );
}
