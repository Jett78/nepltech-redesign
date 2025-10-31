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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const page = () => {
  // Example data
  const packages = [
    {
      id: 1,
      type: "Digital Marketing",
      name: "Business Plan",
      price: "50,000",
      createdAt: "Jan 2 2025",
    },
    {
      id: 2,
      type: "Web Development",
      name: "Starter Plan",
      price: "30,000",
      createdAt: "Feb 10 2025",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Packages</h2>
        <Link href="/dashboard/pricing/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Package
          </Button>
        </Link>
      </div>

      {/* Card Layout */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {packages.map((pkg) => (
          <Card
            key={pkg.id}
            className="shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 rounded-md"
          >
            <CardHeader >
              <CardTitle className="text-lg font-semibold flex justify-between items-center">
                <span className="md:text-base text-sm">{pkg.name}</span>
                <Badge className="bg-blue-500 text-white rounded-md">{pkg.type}</Badge>
              </CardTitle>
            </CardHeader>

            <CardContent className="text-sm text-gray-600 space-y-2">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">
                  Package Price:
                </span>
                <span className="text-gray-700">Rs. {pkg.price}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Created:</span>
                <span>{pkg.createdAt}</span>
              </div>

              {/* Actions */}
              <div className="flex justify-end items-center gap-3 pt-3 border-t mt-3">
                <Link href={`/dashboard/pricing/edit`}>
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
                        this package.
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
