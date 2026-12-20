import { AboutPageContent } from "@/types/about-page";

/**
 * Current About page content, used as the fallback until the dashboard
 * About Page form is saved (saved values win, empty fields keep these).
 * Separate paragraphs in a description with a blank line.
 */
export const ABOUT_DEFAULTS: AboutPageContent = {
  heroBadge: "About Us",
  heroTitle: "Building Digital Solutions That Matter",
  heroDescription:
    "Nepal Tech Innovations is a Kathmandu-based IT company helping businesses grow with websites, mobile apps, software and digital marketing — designed, built and supported under one roof.",
  whoBadge: "Who We Are",
  whoTitle: "Innovators, Strategists & Problem-Solvers",
  whoDescription:
    "At Nepal Tech , we are a team of innovators, strategists, and problem-solvers dedicated to transforming ideas into powerful digital solutions. Founded with a passion for technology and creativity, we specialize in delivering high-quality IT services that empower businesses to grow in the digital era. From web and mobile app development to cloud solutions, AI integration, and digital transformation consulting, we craft tailored solutions that combine innovation with functionality.",
  whoImage:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  badgeTitle: "4+ Years",
  badgeSubtitle: "of Operation in Nepal",
  stats: [
    { num: 4, suffix: "+", text: "Years of Operation" },
    { num: 50, suffix: "+", text: "Industry Sectors Served" },
    { num: 200, suffix: "+", text: "Satisfied Clients" },
    { num: 1200, suffix: "+", text: "Completed Projects" },
  ],
  missionBadge: "What Drives Us",
  missionHeading: "Our Mission & Vision",
  missionTitle: "Our Mission",
  missionDescription:
    "Our mission is to help organizations enhance efficiency, scalability, and user experience through smart technology. We believe in long-term partnerships built on trust, transparency, and measurable results. With a strong focus on innovation and excellence, Nepal Tech continues to lead businesses toward a smarter, more connected future.\n\nWe aim to bridge the gap between ideas and execution — helping organizations harness the power of modern technology to enhance efficiency, connectivity, and growth.",
  missionPoints: [
    "Long-term partnerships built on trust & transparency",
    "Measurable results on every engagement",
    "Innovation & excellence in every delivery",
  ],
  visionTitle: "Our Vision",
  visionDescription:
    "Our vision is to see every Nepali business — from a local shop in Khumaltar to enterprises across the country — competing and winning in the digital world, powered by technology that is beautiful, reliable and made right here in Nepal.\n\nWe are building toward a future where going digital is simple and affordable for everyone: one trusted team for your website, your app, your software and your marketing — so you can focus on running your business while we handle the technology.",
  valuesBadge: "Core Values",
  valuesHeading: "How We Work, Every Day",
  coreValues: [
    {
      title: "Trust & Transparency",
      text: "Honest pricing, clear timelines and no surprises — we say what we will do, and then we do it.",
    },
    {
      title: "Measurable Results",
      text: "Every project is judged by the growth it creates: more customers, more sales, less manual work.",
    },
    {
      title: "Innovation First",
      text: "We keep learning and adopting modern tools and practices, so your product never falls behind.",
    },
    {
      title: "Long-Term Partnership",
      text: "Launch day is the start, not the end — we stay with you as your business grows and changes.",
    },
  ],
  ctaEyebrow: "Let's Work Together",
  ctaTitle: "Ready to Build Your Next Digital Product?",
  ctaDescription:
    "Tell us about your project — we'll get back to you with a plan, a timeline and honest pricing. The consultation is free.",
  ctaButtonText: "Contact Now",
  ctaButtonLink: "/contact",
  ctaImage:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  contactImage:
    "https://images.unsplash.com/photo-1703669020883-66f3e77ae929?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  contactInfoTitle: "Get in Touch",
  contactAvailability:
    "We are available Sunday through Friday during working hours.",
  contactFormTitle: "Fill Out This Form",
  contactFormSubtitle: "You can expect to hear from us within two business days.",
  homeHeroBadge: "Web \u2022 Mobile \u2022 Marketing \u2022 Real Results",
  homeHeroTitleLine1: "Code is our craft,",
  homeHeroTitleLine2: "Design is our",
  homeHeroFlipWords: [
    "Innovation",
    "Identity",
    "Signature",
    "Expertise",
    "Imagination",
    "Expression",
    "Art",
    "Vision",
  ],
  homeHeroDescription:
    "Every line of code, every curve of design \u2014 made with purpose. Building Digital Possibilities for ambitious brands.",
  homeHeroPrimaryText: "Contact Now",
  homeHeroPrimaryLink: "/contact",
  homeHeroSecondaryText: "View Our Works",
  homeHeroSecondaryLink: "/portfolio",
  homeHeroImage: "/megaphone.png",
  homeHeroFeatures: [
    "Data-Driven Strategies",
    "Creative Execution",
    "Measurable Results",
    "Dedicated Support",
  ],
  homeAboutEyebrow: "About Us",
  homeAboutTitle: "Building Digital Solutions That Matter",
  homeAboutDescription:
    "At Nepal Tech , we are a team of innovators, strategists, and problem-solvers dedicated to transforming ideas into powerful digital solutions. Founded with a passion for technology and creativity, we specialize in delivering high-quality IT services that empower businesses to grow in the digital era. From web and mobile app development to cloud solutions, AI integration, and digital transformation consulting, we craft tailored solutions that combine innovation with functionality.",
  homeAboutImage:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  homeAboutBadgeTitle: "4+ Years",
  homeAboutBadgeSubtitle: "of Operation in Nepal",
  homeAboutHighlights: [
    "Web & Mobile App Development",
    "Cloud Solutions",
    "AI Integration",
    "Digital Transformation Consulting",
  ],
  homeAboutButtonText: "Know More",
  homeAboutButtonLink: "/about",
};

const pick = (saved: unknown, fallback: string) =>
  typeof saved === "string" && saved.trim() ? saved : fallback;

export function mergeAboutPage(
  saved: Partial<AboutPageContent> | null
): AboutPageContent {
  if (!saved) return ABOUT_DEFAULTS;
  const d = ABOUT_DEFAULTS;
  return {
    heroBadge: pick(saved.heroBadge, d.heroBadge),
    heroTitle: pick(saved.heroTitle, d.heroTitle),
    heroDescription: pick(saved.heroDescription, d.heroDescription),
    whoBadge: pick(saved.whoBadge, d.whoBadge),
    whoTitle: pick(saved.whoTitle, d.whoTitle),
    whoDescription: pick(saved.whoDescription, d.whoDescription),
    whoImage: pick(saved.whoImage, d.whoImage),
    badgeTitle: pick(saved.badgeTitle, d.badgeTitle),
    badgeSubtitle: pick(saved.badgeSubtitle, d.badgeSubtitle),
    stats:
      Array.isArray(saved.stats) && saved.stats.length ? saved.stats : d.stats,
    missionBadge: pick(saved.missionBadge, d.missionBadge),
    missionHeading: pick(saved.missionHeading, d.missionHeading),
    missionTitle: pick(saved.missionTitle, d.missionTitle),
    missionDescription: pick(saved.missionDescription, d.missionDescription),
    missionPoints:
      Array.isArray(saved.missionPoints) && saved.missionPoints.length
        ? saved.missionPoints
        : d.missionPoints,
    visionTitle: pick(saved.visionTitle, d.visionTitle),
    visionDescription: pick(saved.visionDescription, d.visionDescription),
    valuesBadge: pick(saved.valuesBadge, d.valuesBadge),
    valuesHeading: pick(saved.valuesHeading, d.valuesHeading),
    coreValues:
      Array.isArray(saved.coreValues) && saved.coreValues.length
        ? saved.coreValues
        : d.coreValues,
    ctaEyebrow: pick(saved.ctaEyebrow, d.ctaEyebrow),
    ctaTitle: pick(saved.ctaTitle, d.ctaTitle),
    ctaDescription: pick(saved.ctaDescription, d.ctaDescription),
    ctaButtonText: pick(saved.ctaButtonText, d.ctaButtonText),
    ctaButtonLink: pick(saved.ctaButtonLink, d.ctaButtonLink),
    ctaImage: pick(saved.ctaImage, d.ctaImage),
    contactImage: pick(saved.contactImage, d.contactImage),
    contactInfoTitle: pick(saved.contactInfoTitle, d.contactInfoTitle),
    contactAvailability: pick(saved.contactAvailability, d.contactAvailability),
    contactFormTitle: pick(saved.contactFormTitle, d.contactFormTitle),
    contactFormSubtitle: pick(saved.contactFormSubtitle, d.contactFormSubtitle),
    homeHeroBadge: pick(saved.homeHeroBadge, d.homeHeroBadge),
    homeHeroTitleLine1: pick(saved.homeHeroTitleLine1, d.homeHeroTitleLine1),
    homeHeroTitleLine2: pick(saved.homeHeroTitleLine2, d.homeHeroTitleLine2),
    homeHeroFlipWords:
      Array.isArray(saved.homeHeroFlipWords) && saved.homeHeroFlipWords.length
        ? saved.homeHeroFlipWords
        : d.homeHeroFlipWords,
    homeHeroDescription: pick(saved.homeHeroDescription, d.homeHeroDescription),
    homeHeroPrimaryText: pick(saved.homeHeroPrimaryText, d.homeHeroPrimaryText),
    homeHeroPrimaryLink: pick(saved.homeHeroPrimaryLink, d.homeHeroPrimaryLink),
    homeHeroSecondaryText: pick(saved.homeHeroSecondaryText, d.homeHeroSecondaryText),
    homeHeroSecondaryLink: pick(saved.homeHeroSecondaryLink, d.homeHeroSecondaryLink),
    homeHeroImage: pick(saved.homeHeroImage, d.homeHeroImage),
    homeHeroFeatures:
      Array.isArray(saved.homeHeroFeatures) && saved.homeHeroFeatures.length
        ? saved.homeHeroFeatures
        : d.homeHeroFeatures,
    homeAboutEyebrow: pick(saved.homeAboutEyebrow, d.homeAboutEyebrow),
    homeAboutTitle: pick(saved.homeAboutTitle, d.homeAboutTitle),
    homeAboutDescription: pick(saved.homeAboutDescription, d.homeAboutDescription),
    homeAboutImage: pick(saved.homeAboutImage, d.homeAboutImage),
    homeAboutBadgeTitle: pick(saved.homeAboutBadgeTitle, d.homeAboutBadgeTitle),
    homeAboutBadgeSubtitle: pick(saved.homeAboutBadgeSubtitle, d.homeAboutBadgeSubtitle),
    homeAboutHighlights:
      Array.isArray(saved.homeAboutHighlights) && saved.homeAboutHighlights.length
        ? saved.homeAboutHighlights
        : d.homeAboutHighlights,
    homeAboutButtonText: pick(saved.homeAboutButtonText, d.homeAboutButtonText),
    homeAboutButtonLink: pick(saved.homeAboutButtonLink, d.homeAboutButtonLink),
  };
}
