import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import { Career } from "@/types/career";
import { careerService } from "@/services/career-service";
import DashboardCareerCard from "@/app/components/cards/dashboard-cards/dashboard-career.card";
import { MESSAGES } from "@/constants/messages";
import NoData from "../no-data";

const page = async () => {
  let jobs: Career[] = [];

  try {
    jobs = await careerService.fetchAllCareer();
  } catch (error) {
    console.error(MESSAGES.CAREER.ERROR, error);
    jobs = [];
  }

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
      {jobs.length > 0 ? (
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
