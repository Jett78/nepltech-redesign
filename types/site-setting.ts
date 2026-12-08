export interface SiteSetting {
  id?: string;
  siteName: string;
  siteDescription?: string;
  faviconUrl?: string;
  logoUrl?: string;
  footerLogoUrl?: string;
  contactEmail?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  address?: string;
  googleMap?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
}

export interface PricingAccess {
  username: string;
  passwordSet: boolean;
  password?: string | null;
}
