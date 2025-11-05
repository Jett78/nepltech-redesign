import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Brand } from "@/types/brand";
import { brandService } from "@/services/brand-service";
import DashboardBrandCard from "@/app/components/cards/dashboard-cards/dashboard-brand-card";

const page = async () => {
  const brand: Brand[] = await brandService.fetchAllBrand();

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

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {brand.map((brand) => (
          <DashboardBrandCard key={brand.id} brand={brand} />
        ))}
      </div>
    </div>
  );
};

export default page;
