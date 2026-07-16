import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { PricingFormProvider } from "@/context/pricingFormContext";
import PricingForm from "./(root)/pricing/pricing-form";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Nepal Tech Innovations";

const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  "Nepal Tech Innovations is a leading IT company in Nepal providing web, app, and software development services.";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com";

export const metadata = {
  metadataBase: new URL(SERVER_URL),

  keywords: [
    "Nepal Tech Innovations",
    "innovate tech nepal",
    "Nepal Tech",
    "IT Company in Nepal",
    "Best Tech Company Nepal",
    "Web Development Company Nepal",
    "Software Development Company Nepal",
    "App Development Company Nepal",
    "Digital Marketing Agency Nepal",
    "Graphic Design Company Nepal",
    "Social Media Marketing Nepal",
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

  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="EadohFQ6tDSp4vaQKIPHGJYkSwxgT7azGZrt49_cOAg"
        />
        <Script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WPTBPQT9');`,
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${montserrat.className}`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WPTBPQT9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <PricingFormProvider>{children}</PricingFormProvider>
      </body>
    </html>
  );
}
