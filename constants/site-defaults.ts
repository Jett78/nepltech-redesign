import { SiteSetting } from "@/types/site-setting";

export const DEFAULT_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4958153073253!2d85.3151778753565!3d27.67106667620333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17000477c865%3A0xc8d8ea8f33bee317!2sNepal%20Tech%20Innovations%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1762856675835!5m2!1sen!2snp";

/** Values the site ships with today; used until the dashboard profile is saved. */
export const SITE_DEFAULTS: SiteSetting = {
  siteName: "Nepal Tech Innovations",
  siteDescription:
    "Driven by innovation, we merge design and technology to build seamless, scalable, and impactful digital products for the modern world",
  contactEmail: "info@nepaltechinnov.com",
  phoneNumber: "01-5922332",
  whatsappNumber: "9703808520",
  address: "Khumaltar, Lalitpur",
  googleMap: DEFAULT_MAP_EMBED,
  facebookUrl: "https://www.facebook.com/nepaltechinnov/",
  instagramUrl: "https://www.instagram.com/nepaltechinnov",
  tiktokUrl: "",
  twitterUrl: "",
  linkedinUrl: "https://www.linkedin.com/company/100920011",
  logoUrl: "",
  footerLogoUrl: "",
  faviconUrl: "",
};

const SOCIAL_KEYS: (keyof SiteSetting)[] = [
  "facebookUrl",
  "instagramUrl",
  "tiktokUrl",
  "twitterUrl",
  "linkedinUrl",
];

export function mergeSiteSetting(
  setting?: Partial<SiteSetting> | null
): SiteSetting {
  if (!setting) return SITE_DEFAULTS;
  const merged = { ...SITE_DEFAULTS };
  (Object.keys(SITE_DEFAULTS) as (keyof SiteSetting)[]).forEach((key) => {
    const value = setting[key];
    if (typeof value === "string" && value.trim() !== "") {
      merged[key] = value;
    }
  });
  // Social links are authoritative once a profile row is saved: a link the
  // admin cleared in Company Profile must stay removed on the site, not
  // fall back to the built-in default.
  if (setting.id) {
    SOCIAL_KEYS.forEach((key) => {
      const value = setting[key];
      merged[key] = typeof value === "string" ? value : "";
    });
  }
  return merged;
}

export const telHref = (phone?: string) =>
  `tel:${(phone || "").replace(/[^0-9]/g, "")}`;

/** Split a comma-separated dashboard value into clean single entries. */
export function splitCommaList(value?: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export const whatsappHref = (number?: string, text?: string) => {
  const base = `https://wa.me/${(number || "").replace(/[^0-9]/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

/** The dashboard stores either a full <iframe> embed or a bare maps URL. */
export function mapEmbedSrc(value?: string): string {
  if (!value) return DEFAULT_MAP_EMBED;
  const match = value.match(/src=["']([^"']+)["']/);
  if (match) return match[1];
  if (value.startsWith("http")) return value;
  return DEFAULT_MAP_EMBED;
}
