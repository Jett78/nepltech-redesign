"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import NoData from "../no-data";
import { Course } from "@/types/course";
import { courseService } from "@/services/course-service";
import DashboardCourseCard from "@/components/cards/dashboard-cards/dashboard-course-card";

const page = () => {
  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: () => courseService.fetchAllCourse(),
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Courses</h2>
        <Link href="/dashboard/courses/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Course
          </Button>
        </Link>
      </div>

      {/* Cards Layout */}
      {isLoading ? (
        <CardGridSkeleton />
      ) : courses.length > 0 ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {courses.map((course) => (
            <DashboardCourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default page;
