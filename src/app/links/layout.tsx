import type { Viewport } from "next";
import { Suspense } from "react";
import SiteAnalytics from "@/components/site/SiteAnalytics";
import { bodyFont, headingFont } from "@/lib/site/fonts";

/** Browser bars (Android Chrome, older iOS Safari) match the page's navy. */
export const viewport: Viewport = {
  themeColor: "#071530",
};

/**
 * Link-in-bio page for Instagram, Facebook and Meta ads. It uses the site's look but not its
 * header, footer or sticky call bar. GA4 and the Meta Pixel still load, so ad clicks are counted.
 */
export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-links-page className={`site ${bodyFont.variable} ${headingFont.variable} min-h-screen bg-brand-ink`}>
      {children}
      <Suspense fallback={null}>
        <SiteAnalytics />
      </Suspense>
    </div>
  );
}
