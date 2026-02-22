"use client";

import NoData from "@/app/dashboard/no-data";
import { usePricingFormActions } from "@/context/pricingFormContext";
import { Pricing } from "@/types/pricing";
import Image from "next/image";
import PricingForm from "./pricing-form";
import { pricingService } from "@/services/pricing-service";
import { MESSAGES } from "@/constants/messages";
import { useEffect, useState } from "react";
import { PricingSkeleton } from "./pricing-skeleton";
const MarketingPrice = () => {
  const [pricing, setPricing] = useState<Pricing[]>([]);
  const [loading, setLoading] = useState(false);
  const setPricingFormState = usePricingFormActions();

  const getPricingData = async () => {
    try {
      setLoading(true);
      const res = await pricingService.fetchAllPackages();
      const activePricingList =
        res.filter((pkg: any) => pkg.isActive === true) || [];
      setPricing(activePricingList);
    } catch (error) {
      console.error(MESSAGES.PACKAGE.ERROR, error);
    } finally {
      setLoading(false);
    }
  };

  const bgColors = [
    "bg-cyan-400",
    "bg-rose-400",
    "bg-green-400",
    "bg-yellow-300",
    "bg-purple-300",
  ];

  const pinImages = [
    "/pins/purple.png",
    "/pins/purple.png",
    "/pins/purple.png",
    "/pins/purple.png",
    "/pins/purple.png",
  ];

  useEffect(() => {
    getPricingData();
  }, []);

  if (loading) return <PricingSkeleton />;
  return (
    <div className="">
      {pricing.length > 0 ? (
        <div className="grid lg:grid-cols-3 sm:grid-cols-2  items-center justify-center gap-14 mt-12">
          {pricing.map((plan, index) => (
            <div
              key={index}
              className="relative w-full flex flex-col  items-center"
            >
              <Image
                src={pinImages[index % pinImages.length]}
                alt="pin"
                height={50}
                width={50}
                className="absolute  brightness-50 md:-top-8 left-1/2 -top-4 -translate-x-1/2 md:w-8 md:h-12 h-8 w-6"
              />
              <div
                className={`md:min-w-72 w-full min-h-90  shadow-[0px_3px_1px_rgba(0,0,0,0.6)] overflow-hidden rounded-2xl  p-6 ${
                  bgColors[index % bgColors.length]
                }`}
              >
                <h3 className="md:text-2xl font-bold text-center border-b border-zinc-700 ">
                  {plan.name}
                </h3>

                <div className="py-6">
                  <p className="text-xl font-extrabold text-center">
                    NPR {plan.price.toLocaleString()}
                    <span className="text-sm font-medium"> /month</span>
                  </p>
                  <p className="text-sm text-zinc-800 text-center">{plan.description}</p>
                </div>

                <ul className="space-y-1 mb-6 h-40 bg-white rounded-md p-4 overflow-y-auto ">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-2 items-center text-sm">
                      <span
                        className={`p-[0.6] text-[0.5em] aspect-square rounded-full h-3 flex items-center justify-center  shrink-0 ${
                          bgColors[index % bgColors.length]
                        }`}
                      >
                        ✔️
                      </span>
                      <span>{feature.title}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    setPricingFormState(true);
                    localStorage.setItem(
                      "choosed_plan",
                      JSON.stringify({
                        id: plan.id,
                        name: plan.name,
                      }),
                    );
                  }}
                  className="w-full bg-black cursor-pointer hover:bg-black/80 text-white py-2 rounded-full text-sm font-medium"
                >
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <NoData />
      )}
      <PricingForm />
    </div>
  );
};

export default MarketingPrice;

// const pricingData: Pricing[] = [
//   {
//     id: "1",
//     name: "5 Ko Dum",
//     serviceCategory: "Small Local Shops",
//     description: "Small Local Shops",
//     price: 5000,
//     features: [
//       { title: "12–15 Posts(Raw images + AI captions)" },
//       { title: "Page Revamp" },
//       { title: "WhatsApp Setup" },
//     ],
//   },
//   {
//     id: "2",
//     name: "Market Vistar",
//     serviceCategory: "Growth Seekers",
//     description: "Growth Seekers",
//     price: 20000,
//     features: [
//       { title: "18 Posts" },
//       { title: "4 Reels" },
//       { title: "Ad Management" },
//       { title: "Keywords" },
//       { title: "Persona Setup" },
//     ],
//   },
//   {
//     id: "3",
//     name: "Growth Starter",
//     serviceCategory: "Multi-concept / Service",
//     description: "Multi-concept / Service",
//     price: 40000,
//     features: [
//       { title: "22 Posts" },
//       { title: "6 Reels" },
//       { title: "Ad Funnel" },
//       { title: "Keywords" },
//       { title: "Monthly Strategy Review" },
//     ],
//   },
//   {
//     id: "4",
//     name: "Growth Pro",
//     serviceCategory: "High-Value Venues",
//     description: "High-Value Venues",
//     price: 50000,
//     features: [
//       { title: "25 Posts" },
//       { title: "8 Reels" },
//       { title: "Lead Gen Funnel" },
//       { title: "Keywords" },
//       { title: "Video Shoot Coordination" },
//     ],
//   },
//   {
//     id: "5",
//     name: "Brand Dominance",
//     serviceCategory: "Established Chains",
//     description: "Established Chains",
//     price: 70000,
//     features: [
//       { title: "Daily Content" },
//       { title: "Dedicated Manager" },
//       { title: "Full Meta Advantage" },
//       { title: "Keywords" },
//       { title: "Scaling" },
//     ],
//   },
// ];
