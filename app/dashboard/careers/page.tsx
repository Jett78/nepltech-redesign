"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Career } from "@/types/career";
import { careerService } from "@/services/career-service";
import NoData from "../no-data";
import DashboardCareerCard from "@/components/cards/dashboard-cards/dashboard-career.card";

const page = () => {
  const { data: jobs = [], isLoading } = useQuery<Career[]>({
    queryKey: ["careers"],
    queryFn: () => careerService.fetchAllCareer(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Careers</h2>
        <Link href="/dashboard/careers/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Vacancy
          </Button>
        </Link>
      </div>

      {/* Cards Layout */}
      {isLoading ? (
        <CardGridSkeleton />
      ) : jobs.length > 0 ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <DashboardCareerCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default page;
