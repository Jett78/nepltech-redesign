"use client";
import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";
import { courseService } from "@/services/course-service";
import { Course } from "@/types/course";

const DashboardCourseCard = ({ course }: { course: Course }) => {
  const router = useRouter();
  const handleDelete = async () => {
    try {
      await courseService.deleteCourse(course?.id || "");
      toast.success(MESSAGES.COURSE.DELETE_SUCCESS);
      router.refresh();
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <div>
      <Card
        key={course.id}
        className=" hover:shadow-sm transition-all duration-300  rounded-md"
      >
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex justify-between items-start">
            <span className="md:text-base text-sm">{course.title}</span>
            {/* <Badge
              className={`${
                course.isActive ? "bg-green-500" : "bg-red-500"
              } text-white rounded-md`}
            >
              {course.isActive ? "Active" : "Inactive"}
            </Badge> */}
          </CardTitle>
        </CardHeader>

        <CardContent className="text-sm text-gray-600 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Course Duration:</span>
            <span className="font-medium text-sm">{course.duration}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Course Fee:</span>
            <span className="font-medium text-sm">{course.price}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Tutor:</span>
            <span className="font-medium text-sm">
              {course?.tutor?.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Created:</span>
            <span className="font-medium text-sm">
              {moment(course.createdAt).format("MMM Do YYYY")}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center  pt-3 border-t mt-3">
            <Link href={`/dashboard/applicants/${course.id}`}>
              <Button className="text-xs bg-secondarymain">
                View Applications
              </Button>
            </Link>

            <div className="flex gap-2">
              <Link href={`/dashboard/courses/edit/${course.id}`}>
                <Icon
                  icon="lucide:edit"
                  width="20"
                  height="20"
                  className="text-blue-500 cursor-pointer"
                />
              </Link>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Icon
                    icon="ant-design:delete-outlined"
                    width="20"
                    height="20"
                    className="text-red-500 cursor-pointer"
                  />
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. It will permanently remove
                      this vacancy.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardCourseCard;
