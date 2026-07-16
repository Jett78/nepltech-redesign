import MarketingPrice from "./marketing-price";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";
import Image from "next/image";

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
      <div className="lg:mt-28 mt-26 mb-10 space-y-4 max-w-6xl xl:mx-auto mx-4 md:py-16 flex flex-col items-center relative">
        {/* background image*/}
        <figure className="hidden md:block absolute inset-0 h-full w-full -z-1">
          <Image
            src="/bg-layout.png"
            alt="pattern background image"
            height={500}
            width={500}
            className="h-full w-full "
          />
        </figure>

        {/* overlay */}
        <div className="hidden md:block absolute w-full h-10 bg-linear-to-b top-0 left-0 f  from-[#FBFAF6] via-[#FBFAF6]/80 to-transparent" />
        <div className="hidden md:block absolute w-full h-10 bg-linear-to-t -bottom-4 left-0 from-[#FBFAF6] via-[#FBFAF6]/80 to-transparent" />
        <div className="hidden md:block absolute w-10 h-full bg-linear-to-r top-0 left-0 from-[#FBFAF6] via-[#FBFAF6]/80 to-transparent" />
        <div className="hidden md:block absolute w-10 h-full bg-linear-to-l top-0 right-0 from-[#FBFAF6] via-[#FBFAF6]/80 to-transparent" />

        <div className="flex flex-col justify-center items-center">
          <h2 className=" sm:text-3xl text-xl font-bold text-center">
            {" "}
            <span className="text-primarymain ">Digital Marketing </span>
            Packages
          </h2>
          <p className=" mt-2 text-center sm:text-sm text-xs">
            Prices may vary depending on the scope of work and complexity of the
            project.
          </p>
        </div>

        <MarketingPrice />
      </div>
      <Testimonials />
      <Cta />
    </main>
  );
};

export default Pricing;
