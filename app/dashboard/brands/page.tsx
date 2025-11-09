import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Brand } from "@/types/brand";
import { brandService } from "@/services/brand-service";
import DashboardBrandCard from "@/app/components/cards/dashboard-cards/dashboard-brand-card";
import NoData from "../no-data";
import { MESSAGES } from "@/constants/messages";

const page = async () => {
  let brand: Brand[] = [];
  try {
    brand = await brandService.fetchAllBrand();
  } catch (error) {
    console.error(MESSAGES.BRAND.ERROR, error);
    brand = [];
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Brands</h2>
        <Link href="/dashboard/brands/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Brand
          </Button>
        </Link>
      </div>

      {brand.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brand.map((brand) => (
            <DashboardBrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default page;
