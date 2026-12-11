import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeDollarSign, Globe, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import LinksClickTracker from "@/components/site/links/LinksClickTracker";
import LinksShareButton from "@/components/site/links/LinksShareButton";
import SocialIcon from "@/components/site/SocialIcon";
import { business, services } from "@/lib/site/config";
import { homeImages, type HomeImageKey } from "@/lib/site/images";
import { buildPageMetadata } from "@/lib/site/seo";
import { getSocialProfiles } from "@/lib/site/socialProfiles";

/** Kept out of search results: it only repeats links that already have their own pages. */
const pageMetadata = buildPageMetadata({
  title: "Links",
  description:
    "Get a free estimate, call Elite Builders IX, and see our framing services, projects and service areas.",
  path: "/links",
  noIndex: true,
});

// This layout has no title template, so the brand is added here.
export const metadata: Metadata = {
  ...pageMetadata,
  title: { absolute: `Links | ${business.name}` },
};

const socialProfiles = getSocialProfiles();

type Thumb = { src: string; alt: string } | { icon: LucideIcon };

type LinkItem = {
  label: string;
  sublabel?: string;
  href: string;
  thumb: Thumb;
};

const photo = (key: HomeImageKey): Thumb => homeImages[key];

const framing = services.find((service) => service.slug === "framing-contractor");

// Framing only: the link list stays short, and Home Builder is reachable from the site.
const offerLinks: LinkItem[] = [
  ...(framing
    ? [
        {
          label: framing.title,
          sublabel: "Residential & custom framing",
          href: framing.href,
          thumb: photo(framing.image),
        },
      ]
    : []),
  {
    label: "Financing Options",
    sublabel: "Ways to pay for your project",
    href: "/financing",
    thumb: { icon: BadgeDollarSign },
  },
];

const aboutLinks: LinkItem[] = [
  {
    label: "See Our Work",
    sublabel: "Recent framing projects",
    href: "/projects",
    thumb: photo("mammothCraneTrussLift"),
  },
  {
    label: "Service Areas",
    sublabel: "Bay Area · Central Valley · SoCal",
    href: "/service-areas",
    thumb: photo("bayAreaNorthBayService"),
  },
  {
    label: "Our Story",
    sublabel: `Family-owned since ${business.foundedYear}`,
    href: "/about",
    thumb: { src: "/images/team/group-photo.webp", alt: "The Elite Builders IX team" },
  },
  {
    label: "Find Us on Google",
    sublabel: "Reviews, directions & hours",
    href: business.googleMapsUrl,
    thumb: { icon: MapPin },
  },
];

function ThumbBox({ thumb }: { thumb: Thumb }) {
  if ("icon" in thumb) {
    const Icon = thumb.icon;
    return (
      <span className="flex size-12 items-center justify-center rounded-xl bg-site-surface text-brand-navy">
        <Icon size={22} aria-hidden />
      </span>
    );
  }

  return (
    <Image
      src={thumb.src}
      alt=""
      width={96}
      height={96}
      sizes="48px"
      className="size-12 rounded-xl object-cover"
    />
  );
}

function LinkButton({ item }: { item: LinkItem }) {
  const content = (
    <>
      <ThumbBox thumb={item.thumb} />
      <span className="min-w-0 text-center">
        <span className="block font-display text-base font-semibold leading-snug text-brand-ink">
          {item.label}
        </span>
        {item.sublabel ? (
          <span className="mt-0.5 block text-[0.8125rem] leading-snug text-site-text-muted">
            {item.sublabel}
          </span>
        ) : null}
      </span>
      <span aria-hidden className="size-12" />
    </>
  );

  const className =
    "grid min-h-16 grid-cols-[3rem_1fr_3rem] items-center gap-3 rounded-2xl bg-white p-2 shadow-[0_12px_28px_-18px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-site-surface";

  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} data-links-label={item.label} className={className}>
        {content}
      </Link>
    );
  }

  // Web links open in a new tab; phone and email links hand off to the dialer or mail app.
  const isWeb = /^https?:\/\//.test(item.href);
  return (
    <a
      href={item.href}
      data-links-label={item.label}
      className={className}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="pt-5 text-center font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
      {children}
    </h2>
  );
}

export default function LinksPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(74,163,221,0.22),transparent_70%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[36rem] px-5 pb-12 pt-6">
        <div className="flex justify-end">
          <LinksShareButton title={business.name} />
        </div>

        {/* Profile */}
        <header className="flex flex-col items-center text-center">
          <span className="flex size-28 items-center justify-center overflow-hidden rounded-full bg-white p-4 ring-4 ring-white/10">
            <Image
              src="/logo.png"
              alt=""
              width={192}
              height={192}
              priority
              quality={95}
              className="size-full object-contain"
            />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
            {business.name}
          </h1>
          <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-white/75">
            Framing-first contractor since {business.foundedYear}. Serving the Bay Area, Central
            Valley &amp; Southern California.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-solid border-white/15 px-3 py-1 text-xs font-medium text-white/70">
            <ShieldCheck size={14} aria-hidden />
            Licensed &amp; insured · {business.license}
          </p>

          {socialProfiles.length > 0 ? (
            <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Social media">
              {socialProfiles.map((profile) => (
                <li key={profile.network}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-links-label={profile.label}
                    aria-label={`${business.name} on ${profile.label}`}
                    className="flex size-11 items-center justify-center rounded-full border border-solid border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <SocialIcon network={profile.network} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {/* Links */}
        <nav aria-label="Links" className="mt-8">
          <ul className="space-y-3">
            <li>
              <Link
                href="/#estimate"
                data-links-label="Get a Free Estimate"
                className="flex min-h-16 flex-col items-center justify-center rounded-2xl bg-brand-red px-5 py-3 text-center text-white shadow-[0_14px_30px_-14px_rgba(227,27,35,0.8)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-red-dark"
              >
                <span className="inline-flex items-center gap-2 font-display text-lg font-bold">
                  Get a Free Estimate
                  <ArrowRight size={18} aria-hidden />
                </span>
                <span className="mt-0.5 text-[0.8125rem] text-white/85">
                  No pressure. No obligation. We reply within one business day.
                </span>
              </Link>
              {/* The form is the main action; calling stays available as a quiet backup. */}
              <p className="mt-1 text-center text-sm text-white/65">
                Prefer to talk?{" "}
                <a
                  href={business.phoneHref}
                  data-links-label="Call"
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline"
                >
                  <Phone size={14} aria-hidden />
                  Call {business.phone}
                </a>
              </p>
            </li>
            <li>
              <LinkButton
                item={{
                  label: "Visit Our Website",
                  sublabel: "elitebuildersco.com",
                  href: "/",
                  thumb: { icon: Globe },
                }}
              />
            </li>

            <li>
              <SectionHeading>What we offer</SectionHeading>
            </li>
            {offerLinks.map((item) => (
              <li key={item.href}>
                <LinkButton item={item} />
              </li>
            ))}

            <li>
              <SectionHeading>Get to know us</SectionHeading>
            </li>
            {aboutLinks.map((item) => (
              <li key={item.href}>
                <LinkButton item={item} />
              </li>
            ))}
          </ul>
        </nav>

        <footer className="mt-10 text-center text-xs text-white/55">
          <Link href="/" className="font-semibold text-white/80 hover:text-white">
            elitebuildersco.com
          </Link>
          <p className="mt-1">
            © {new Date().getFullYear()} {business.name} · {business.address.city}, {business.address.state}
          </p>
        </footer>
      </div>

      <LinksClickTracker />
    </main>
  );
}
