import Header from "../components/layout/header/page";
import Footer from "../components/layout/footer/page";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "http://nepaltechinnov.com/"
  ),

  keywords: [
    "Nepal Tech Innovations",
    "innovate tech nepal",
    "Nepal Tech",
    "Nepal Tech Innov",
    "IT Company in Nepal",
    "Best Tech Company Nepal",
    "Web Development Company Nepal",
    "Software Development Company Nepal",
    "App Development Company Nepal",
    "Digital Marketing Agency Nepal",
    "Graphic Design Company Nepal",
    "Social Media Marketing Nepal",
    "Best web development company in Nepal",
    "Leading software company in Nepal",
    "Top IT services provider in Kathmandu",
    "Affordable app development company Nepal",
    "Hire web developers in Nepal",
  ],

  title: {
    default: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description: `${process.env.NEXT_PUBLIC_APP_DESCRIPTION}`,
  openGraph: {
    description: `${process.env.NEXT_PUBLIC_APP_DESCRIPTION}`,
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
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
    icon: "/logo/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased`}>
        <div className="flex flex-col min-h-screen ">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
