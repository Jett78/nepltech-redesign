import Footer from "@/components/layout/footer/page";
import Header from "@/components/layout/header/page";
import { ThemeProvider } from "@/components/theme-provider";
import { getSiteSetting } from "@/lib/site-setting";

// Structured data always points at the real production domain.
const BASE_URL = "https://nepaltechinnov.com";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const setting = await getSiteSetting();

  const sameAs = [
    setting.facebookUrl,
    setting.instagramUrl,
    setting.linkedinUrl,
    setting.tiktokUrl,
    setting.twitterUrl,
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: setting.siteName,
        url: BASE_URL,
        logo: setting.logoUrl || `${BASE_URL}/logo/logo.png`,
        description: setting.siteDescription,
        email: setting.contactEmail,
        telephone: setting.phoneNumber,
        address: {
          "@type": "PostalAddress",
          streetAddress: setting.address,
          addressLocality: "Lalitpur",
          addressCountry: "NP",
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: setting.siteName,
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  };

  return (
    <ThemeProvider>
      <div className="public-site flex flex-col min-h-screen bg-[#FBFAF6] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
