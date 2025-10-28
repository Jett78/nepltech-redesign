import CodingPricing from "./coding-price";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "http://nepaltechinnov.com/"
  ),

  keywords: [
    "nepal tech",
    "nepaltech innov",
    "nepal tech innovations",
    "best",
    "leading IT Company",
    "best tech company",
    "It Company in Nepal",
    "best web development company",
  ],

  title: {
    default: `Pricing Plans | Digital Marketing Packages`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description: "Discover affordable and transparent pricing plans from Nepal Tech Innovations. Get the best value for web development, app creation, software solutions, and digital marketing services.",
  openGraph: {
    description: "Discover affordable and transparent pricing plans from Nepal Tech Innovations. Get the best value for web development, app creation, software solutions, and digital marketing services.",
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/pricing`,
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
    alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/pricing`,
  },
};

const Pricing = () => {
  return (
    <main className="flex flex-col gap-y-10">
      <div className="lg:mt-32 mt-26 mb-10 space-y-4 max-w-5xl xl:mx-auto mx-4 flex flex-col items-center">
        <div className="flex flex-col justify-center items-center">
          <h2 className="lg:text-4xl sm:text-3xl text-2xl font-bold text-center">
            {" "}
            <span className="text-primarymain ">Digital Marketting </span>Packages
          </h2>
          <p className=" text-lighttext mt-2 text-center sm:text-base text-sm">
            Prices may vary depending on the scope of work and complexity of the
            project.
          </p>
        </div>

        <CodingPricing />
      </div>
      <Testimonials />
      <Cta />
    </main>
  );
};

export default Pricing;
