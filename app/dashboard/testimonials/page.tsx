import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import NoData from "../no-data";
import { Testimonial } from "@/types/testimonial";
import { testimonialService } from "@/services/testimonial-service";
import DashboardTestimonialCard from "@/app/components/cards/dashboard-cards/dashboard-testimonial-card";
import { MESSAGES } from "@/constants/messages";

const page = async () => {
  let testimonial: Testimonial[] = [];
  try {
    testimonial = await testimonialService.fetchAllTestimonial();
  } catch (error) {
    console.error(MESSAGES.TESTIMONIAL.ERROR, error);
    testimonial = [];
  }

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

      {testimonial.length > 0 ? (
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
