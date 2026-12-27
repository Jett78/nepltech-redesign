"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import NoData from "../no-data";
import { Testimonial } from "@/types/testimonial";
import { testimonialService } from "@/services/testimonial-service";
import DashboardTestimonialCard from "@/components/cards/dashboard-cards/dashboard-testimonial-card";

const page = () => {
  const { data: testimonial = [], isLoading } = useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: () => testimonialService.fetchAllTestimonial(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">
          Testimonials
        </h2>
        <Link href="/dashboard/testimonials/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Testimonial
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <CardGridSkeleton />
      ) : testimonial.length > 0 ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {testimonial.map((tes) => (
            <DashboardTestimonialCard key={tes.id} tes={tes} />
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
