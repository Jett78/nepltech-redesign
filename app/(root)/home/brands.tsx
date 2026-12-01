import BrandSlider from "@/components/sliders/brand-slider";
import NoData from "@/app/dashboard/no-data";
import { MESSAGES } from "@/constants/messages";
import { brandService } from "@/services/brand-service";
import { Brand } from "@/types/brand";
import React from "react";

const Brands = async () => {
  let brand: Brand[] = [];
  try {
    const res = await brandService.fetchAllBrand();
    brand = res?.filter((brand: Brand) => brand.isPublished) || [];
  } catch (error) {
    console.error(MESSAGES.BRAND.ERROR, error);
    brand = [];
  }
  return (
    <main className="bg-secondarymain relative md:py-16 py-8">
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />

      <div className="max-w-7xl xl:mx-auto mx-4 relative z-[1]">
        <div className="flex flex-col justify-center items-center">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Trusted by Leading {""}
            <span className="  ">Brands</span>{" "}
          </h2>
          <p className=" mt-2 font-medium text-white/80 text-center text-xs">
            We’re proud to have collaborated with a diverse range of
            brands—helping them bring their ideas to life.
          </p>
        </div>

        {brand.length > 0 ? (
          <div className=" md:mt-16 mt-8 ">
            <BrandSlider brand={brand} />
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </main>
  );
};

export default Brands;
