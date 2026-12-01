import MarketingPrice from "./marketing-price";
import DemoSites from "./demo-sites";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "digital marketing pricing Nepal",
    "web development cost Nepal",
    "IT service packages Nepal",
    "affordable web development Nepal",
    "marketing plans Kathmandu",
    "SEO pricing Nepal",
  ],

  title: {
    default: `Pricing Plans | Digital Marketing Packages`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Discover affordable and transparent pricing plans from Nepal Tech Innovations. Get the best value for web development, app creation, software solutions, and digital marketing services.",
  openGraph: {
    description:
      "Discover affordable and transparent pricing plans from Nepal Tech Innovations. Get the best value for web development, app creation, software solutions, and digital marketing services.",
    title: `Pricing | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/pricing`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Pricing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Pricing | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Discover affordable and transparent pricing plans for web development, app creation, and digital marketing services.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/pricing`,
  },
};

const Pricing = () => {
  return (
    <main className="flex flex-col gap-y-10">
      <div className="mb-10 mt-32 flex w-full flex-col items-center  px-4 pb-20 pt-10 md:pt-14 lg:mt-36">
        <div className="flex max-w-2xl flex-col items-center justify-center text-center">
          <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            Packages &amp; Pricing
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
            Choose the Right <span className="text-primarymain">Package</span>
          </h2>
          <span className="mt-5 flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
          <p className="mt-4 text-sm text-zinc-500 sm:text-base">
            Prices may vary depending on the scope of work and complexity of
            the project. Transparent packages with no hidden costs.
          </p>
        </div>

        <div className="mt-12 w-full max-w-7xl">
          <MarketingPrice />
        </div>
      </div>
      <DemoSites />
      <Testimonials />
      <Cta />
    </main>
  );
};

export default Pricing;
