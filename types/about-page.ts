export interface AboutStat {
  num: number;
  suffix: string;
  text: string;
}

export interface AboutValue {
  title: string;
  text: string;
}

export interface AboutPageContent {
  id?: string;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  whoBadge: string;
  whoTitle: string;
  whoDescription: string;
  whoImage: string;
  badgeTitle: string;
  badgeSubtitle: string;
  stats: AboutStat[];
  missionBadge: string;
  missionHeading: string;
  missionTitle: string;
  missionDescription: string;
  missionPoints: string[];
  visionTitle: string;
  visionDescription: string;
  valuesBadge: string;
  valuesHeading: string;
  coreValues: AboutValue[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  ctaImage: string;
  contactImage: string;
  contactInfoTitle: string;
  contactAvailability: string;
  contactFormTitle: string;
  contactFormSubtitle: string;
  homeHeroBadge: string;
  homeHeroTitleLine1: string;
  homeHeroTitleLine2: string;
  homeHeroFlipWords: string[];
  homeHeroDescription: string;
  homeHeroPrimaryText: string;
  homeHeroPrimaryLink: string;
  homeHeroSecondaryText: string;
  homeHeroSecondaryLink: string;
  homeHeroImage: string;
  homeHeroFeatures: string[];
  homeAboutEyebrow: string;
  homeAboutTitle: string;
  homeAboutDescription: string;
  homeAboutImage: string;
  homeAboutBadgeTitle: string;
  homeAboutBadgeSubtitle: string;
  homeAboutHighlights: string[];
  homeAboutButtonText: string;
  homeAboutButtonLink: string;
}
