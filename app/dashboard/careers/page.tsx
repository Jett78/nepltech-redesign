"use client";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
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
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const page = () => {
  const jobs = [
    {
      id: 1,
      title: "Backend Engineer",
      vacancy: 4,
      applied: 20,
      isActive: true,
      createdAt: "Jan 2 2025",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      vacancy: 2,
      applied: 8,
      isActive: false,
      createdAt: "Feb 10 2025",
    },
  ];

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
          <Card
            key={job.id}
            className="shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 rounded-md"
          >
            <CardHeader >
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
                <span className="font-medium text-gray-800">Vacancy:</span>
                <span>{job.vacancy}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Applied:</span>
                <span>{job.applied}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Created:</span>
                <span>{job.createdAt}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end items-center gap-3 pt-3 border-t mt-3">
                <Link href={`/dashboard/careers/edit`}>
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
                      <AlertDialogAction>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default page;
