"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import NoData from "../no-data";
import { tutorService } from "@/services/tutorService";
import { Tutor } from "@/types/tutor";
import DashboardTutorCard from "@/components/cards/dashboard-cards/dashboard-tutor-card";

const page = () => {
  const { data: tutor = [], isLoading } = useQuery<Tutor[]>({
    queryKey: ["tutors"],
    queryFn: () => tutorService.fetchAllTutor(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Tutor</h2>
        <Link href="/dashboard/tutors/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Tutor
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <CardGridSkeleton />
      ) : tutor.length > 0 ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {tutor.map((tutor) => (
            <DashboardTutorCard key={tutor.id} tutor={tutor} />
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
