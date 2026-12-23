import { GeistSans } from "geist/font/sans";
import Script from "next/script";
import "./globals.css";
import ViewTracker from "@/components/view-tracker";
import { PricingFormProvider } from "@/context/pricingFormContext";
import PricingForm from "./(root)/authpricing/pricing-form";
import { getRawSiteSetting } from "@/lib/site-setting";

// Geist variable font (self-hosted via the geist package) — weights 100-900.

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Nepal Tech Innovations";

const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  "Nepal Tech Innovations is a leading IT company in Nepal providing web, app, and software development services.";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com";

const baseMetadata = {
  metadataBase: new URL(SERVER_URL),

  keywords: [
    "Nepal Tech Innovations",
    "IT company in Nepal",
    "web development company Nepal",
    "software development Nepal",
    "app development Nepal",
    "digital marketing agency Nepal",
    "graphic design company Nepal",
    "social media marketing Nepal",
    "best tech company Nepal",
    "Kathmandu IT services",
  ],

  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },

  description: APP_DESCRIPTION,

  openGraph: {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    type: "website",
    url: SERVER_URL,
    site_name: APP_NAME,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: ["/logo/logo.png"],
  },

  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
};

export async function generateMetadata() {
  const setting = await getRawSiteSetting();
  if (!setting) return baseMetadata;

  return {
    ...baseMetadata,
    title: setting.siteName
      ? {
          default: setting.siteName,
          // Suffix uses the short brand name only, so a siteName like
          // "Brand | Tagline" does not repeat itself on every page.
          template: `%s | ${setting.siteName.split("|")[0].trim()}`,
        }
      : baseMetadata.title,
    description: setting.siteDescription || baseMetadata.description,
    icons: {
      icon: setting.faviconUrl || baseMetadata.icons.icon,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="EadohFQ6tDSp4vaQKIPHGJYkSwxgT7azGZrt49_cOAg"
        />
      </head>
      <body className={`${GeistSans.variable} ${GeistSans.className}`}>
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){var loaded=false;function load(){if(loaded)return;loaded=true;w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=GTM-WPTBPQT9';d.head.appendChild(j);}['scroll','click','touchstart','keydown','mousemove'].forEach(function(e){w.addEventListener(e,load,{once:true,passive:true});});setTimeout(load,4000);})(window,document);`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WPTBPQT9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <PricingFormProvider>
          <ViewTracker />
          {children}
        </PricingFormProvider>
      </body>
    </html>
  );
}
