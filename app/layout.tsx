import { Montserrat } from "next/font/google";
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
      </head>
      <body className={`${montserrat.variable} ${montserrat.className}`}>
        <PricingFormProvider>{children}</PricingFormProvider>
      </body>
    </html>
  );
}
