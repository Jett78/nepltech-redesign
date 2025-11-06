import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Career } from "@/types/career";
import { careerService } from "@/services/career-service";
import DashboardCareerCard from "@/app/components/cards/dashboard-cards/dashboard-career.card";

const page = async () => {
  const jobs: Career[] = await careerService.fetchAllCareer();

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
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {jobs.map((job) => (
          <DashboardCareerCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default page;
