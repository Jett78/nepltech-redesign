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
      const activePricingList: Pricing[] =
        res.filter((pkg: Pricing) => pkg.isActive === true) || [];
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
              className="relative w-full h-full flex flex-col  items-center"
            >
              <Image
                src={pinImages[index % pinImages.length]}
                alt="pin"
                height={50}
                width={50}
                className="absolute  z-1 brightness-50 md:-top-8 left-1/2 -top-4 -translate-x-1/2 md:w-8 md:h-12 h-8 w-6"
              />
              <div
                className={`md:min-w-72 w-full min-h-90 h-full  relative shadow-[0px_3px_1px_rgba(0,0,0,0.6)] overflow-hidden rounded-2xl  p-6 ${
                  bgColors[index % bgColors.length]
                }`}
              >
                <h3 className="md:text-2xl font-bold text-center border-b border-zinc-700 ">
                  {plan.name}
                </h3>

                <div className="py-6">
                  {plan.discountedPrice ? (
                    <>
                      <p className="text-xl font-extrabold text-center">
                        NPR {plan.discountedPrice.toLocaleString()}
                        <span className="text-sm font-bold"> {" "}+VAT</span>
                        <span className="text-sm font-medium"> /month</span>
                      </p>
                      <p className="text-sm text-center text-zinc-600 line-through">
                        NPR {plan.price.toLocaleString()}
                      </p>
                    </>
                  ) : (
                    <p className="text-xl font-extrabold text-center">
                      NPR {plan.price.toLocaleString()}
                      <span className="text-sm font-bold"> {" "}+VAT</span>
                      <span className="text-sm font-medium"> /month</span>
                    </p>
                  )}
                  <p className="text-sm text-zinc-800 text-center">
                    {plan.description}
                  </p>
                  {(plan.delivery || plan.revision || plan.support) && (
                    <div className="flex flex-col gap-1 text-sm text-center text-zinc-800 pt-3">
                      {plan.delivery && (
                        <p>
                          <span className="font-semibold">Delivery:</span>{" "}
                          {plan.delivery}
                        </p>
                      )}
                      {plan.revision && (
                        <p>
                          <span className="font-semibold">Revision:</span>{" "}
                          {plan.revision}
                        </p>
                      )}
                      {plan.support && (
                        <p>
                          <span className="font-semibold">Support:</span>{" "}
                          {plan.support}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <ul className="space-y-1 mb-6 md:min-h-90  bg-white rounded-md p-4  ">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-2  text-sm">
                      <span
                        className={`text-[0.5em] aspect-square  rounded-full h-3 justify-center p-[0.6] flex shrink-0 ${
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
