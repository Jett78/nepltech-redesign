"use client";
import React from "react";
import { useQueryClient } from "@tanstack/react-query";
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
import { Career } from "@/types/career";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { careerService } from "@/services/career-service";
import toast from "react-hot-toast";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";

const DashboardCareerCard = ({ job }: { job: Career }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const handleDelete = async () => {
    try {
      await careerService.deleteCareer(job?.id || "");
      toast.success(MESSAGES.CAREER.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["careers"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <div>
      <Card
        key={job.id}
        className=" hover:shadow-sm transition-all duration-300  rounded-md"
      >
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex justify-between items-start">
            <span className="md:text-base text-sm">{job.title}</span>
            <Badge
              className={`${
                job.isActive ? "bg-green-500" : "bg-red-500"
              } text-white rounded-md`}
            >
              {job.isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
        </CardHeader>

        <CardContent className="text-sm text-gray-600 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Type:</span>
            <span className="font-medium text-sm">{job.type}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Salary:</span>
            <span className="font-medium text-sm">{job.salary}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Applicants:</span>
            <span className="font-medium text-sm">
              {job?.applicants?.length || 0}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Created:</span>
            <span className="font-medium text-sm">
              {moment(job.createdAt).format("MMM Do YYYY")}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center  pt-3 border-t mt-3">
            <Link href={`/dashboard/applicants/${job.id}`}>
              <Button className="text-xs bg-secondarymain">
                View Applications
              </Button>
            </Link>

            <div className="flex gap-2">
              <Link href={`/dashboard/careers/edit/${job.id}`}>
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

export default DashboardCareerCard;
