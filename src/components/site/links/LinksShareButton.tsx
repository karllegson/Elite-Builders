"use client";

import { useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";

type Feedback = "idle" | "copied" | "failed";

/** Old-style copy for in-app browsers (Instagram, Facebook) where the Clipboard API is missing or blocked. */
function copyWithTextarea(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
}

async function copyLink(url: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Blocked: try the textarea way below.
  }
  return copyWithTextarea(url);
}

/**
 * Opens the phone's share sheet. Where there is none, or the browser refuses it (common in
 * in-app browsers), it copies the link and says so on screen.
 */
export default function LinksShareButton({ title }: { title: string }) {
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const timer = useRef<number | undefined>(undefined);

  const show = (next: Feedback) => {
    setFeedback(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback("idle"), 4000);
  };

  const share = async () => {
    const url = window.location.origin + window.location.pathname;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // The visitor closed the share sheet: leave it there.
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        // Any other refusal falls through to copying.
      }
    }

    show((await copyLink(url)) ? "copied" : "failed");
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={share}
        aria-label="Share this page"
        className="flex size-11 items-center justify-center rounded-full border border-solid border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/40 hover:text-white"
      >
        {feedback === "copied" ? <Check size={18} aria-hidden /> : <Share2 size={18} aria-hidden />}
      </button>
      <p
        role="status"
        className={`absolute right-0 top-full mt-2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-ink shadow-lg transition-opacity ${
          feedback === "idle" ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {feedback === "copied" ? "Link copied" : feedback === "failed" ? "Copy the link from the address bar" : ""}
      </p>
    </div>
  );
}
