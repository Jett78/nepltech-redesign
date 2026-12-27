"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { pricingService } from "@/services/pricing-service";
import { Pricing } from "@/types/pricing";
import NoData from "../no-data";
import DashboardPackageCard from "@/components/cards/dashboard-cards/dashboard-package-card";
import PricingAccessCard from "./pricing-access-card";

const page = () => {
  const { data: pricing = [], isLoading } = useQuery<Pricing[]>({
    queryKey: ["pricing"],
    queryFn: () => pricingService.fetchAllPackages(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Packages</h2>
        <Link href="/dashboard/pricing/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Package
          </Button>
        </Link>
      </div>

      <PricingAccessCard />

      {isLoading ? (
        <CardGridSkeleton />
      ) : pricing.length > 0 ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {pricing.map((pkg) => (
            <DashboardPackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div>
          <NoData />
        </div>
      )}
    </div>
  );
};

export default page;
