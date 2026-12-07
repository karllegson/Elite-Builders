"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/** Opens the phone's share sheet, or copies the page link where sharing isn't available. */
export default function LinksShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.origin + window.location.pathname;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // Closing the share sheet rejects; nothing to do.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address bar still has the link.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Link copied" : "Share this page"}
      className="flex size-11 items-center justify-center rounded-full border border-solid border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/40 hover:text-white"
    >
      {copied ? <Check size={18} aria-hidden /> : <Share2 size={18} aria-hidden />}
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </button>
  );
}
