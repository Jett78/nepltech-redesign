import NoData from "@/app/dashboard/no-data";
import { MESSAGES } from "@/constants/messages";
import { pricingService } from "@/services/pricing-service";
import { Pricing } from "@/types/pricing";
import { Icon } from "@iconify/react";
import React from "react";
const CodingPricing = async () => {
  let pricing: Pricing[] = [];

  try {
    pricing = await pricingService.fetchAllPackages();
    pricing = pricing.filter((pkg) => pkg.isActive === true) || [];
  } catch (error) {
    console.error(MESSAGES.PACKAGE.ERROR, error);
    pricing = [];
  }
  return (
    <div>
      {pricing.length > 0 ? (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10 mt-12">
          {pricing.map((plan, index) => (
            <div
              key={index}
              className="p-6 rounded-md border border-primarymain/20 bg-white shadow-sm"
            >
              <div className="flex flex-col items-center justify-center space-y-2">
                <h2 className="  font-bold text-xl">{plan.name}</h2>
                <p className="text-3xl font-bold  text-green-500">
                  {plan.price}{" "}
                  <span className="text-sm font-semibold">/month</span>
                </p>
                <p className="font-medium text-lighttext text-xs tracking-wide text-center">
                  {plan.description}
                </p>
              </div>
              <ul className="mt-10 space-y-4">
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    className="  text-base flex items-center gap-2"
                  >
                    <span className="p-1 bg-green-500 text-white rounded-full">
                      {" "}
                      <Icon
                        icon="hugeicons:tick-01"
                        width="14"
                        height="14"
                      />{" "}
                    </span>
                    <p className="font-medium tracking-wide text-xs">
                      {feature.title}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default CodingPricing;
