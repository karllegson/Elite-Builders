import type { Metadata } from "next";
import { Suspense } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SiteAnalytics from "@/components/site/SiteAnalytics";
import MobileStickyCta from "@/components/site/MobileStickyCta";
import EstimateHashScroll from "@/components/site/EstimateHashScroll";
import { SiteAdminBarGate } from "@/components/site/SiteAdminBarGate";
import JsonLd from "@/components/site/JsonLd";
import { organizationSchema, siteDefaultMetadata } from "@/lib/site/seo";
import { siteBusinessSchema } from "@/lib/site/structuredData";
import { bodyFont, headingFont } from "@/lib/site/fonts";

export const metadata: Metadata = siteDefaultMetadata;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  // No cookies() here so public pages can be cached; the admin bar is checked in the browser.
  return (
    <div data-site-root className={`site ${bodyFont.variable} ${headingFont.variable} flex min-h-screen flex-col`}>
      <JsonLd data={[organizationSchema, siteBusinessSchema()]} />
      <SiteAdminBarGate />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <Suspense fallback={null}>
        <SiteAnalytics />
      </Suspense>
      <EstimateHashScroll />

      {/* Sticky mobile call-to-action bar — hidden until past hero / top of page */}
      <MobileStickyCta />
    </div>
  );
}
