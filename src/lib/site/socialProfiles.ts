import {
  createDefaultSiteConfigValues,
  type SiteConfigValues,
} from "@/lib/admin/siteConfigSettings";

export type SocialNetwork =
  | "facebook"
  | "twitter"
  | "instagram"
  | "linkedin"
  | "youtube"
  | "pinterest";

export type SocialProfile = { network: SocialNetwork; label: string; url: string };

/** The Site Config "Social Media" fields, in the order the admin lists them. */
const SOCIAL_FIELDS: Array<{ key: string; network: SocialNetwork; label: string }> = [
  { key: "socialFacebook", network: "facebook", label: "Facebook" },
  { key: "socialTwitter", network: "twitter", label: "X (Twitter)" },
  { key: "socialInstagram", network: "instagram", label: "Instagram" },
  { key: "socialLinkedIn", network: "linkedin", label: "LinkedIn" },
  { key: "socialYoutube", network: "youtube", label: "YouTube" },
  { key: "socialPinterest", network: "pinterest", label: "Pinterest" },
];

/** Social profiles with a URL set. Empty fields are skipped, so no icon or schema entry shows. */
export function getSocialProfiles(
  values: SiteConfigValues = createDefaultSiteConfigValues(),
): SocialProfile[] {
  return SOCIAL_FIELDS.flatMap(({ key, network, label }) => {
    const url = values[key]?.trim() ?? "";
    return /^https?:\/\//i.test(url) ? [{ network, label, url }] : [];
  });
}

/** Profile URLs for schema.org `sameAs`. */
export function socialProfileUrls(): string[] {
  return getSocialProfiles().map((profile) => profile.url);
}
