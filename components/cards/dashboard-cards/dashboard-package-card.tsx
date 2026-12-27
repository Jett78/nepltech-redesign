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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Pricing } from "@/types/pricing";
import toast from "react-hot-toast";
import moment from "moment";
import { pricingService } from "@/services/pricing-service";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";

type Props = {
  pkg: Pricing;
};

const DashboardPackageCard = ({ pkg }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const handleDelete = async () => {
    try {
      await pricingService.deletePackage(pkg?.id || "");
      toast.success(MESSAGES.PACKAGE.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["pricing"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <Card
      key={pkg.id}
      className=" hover:shadow-sm  transition-all duration-300  rounded-md"
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex justify-between items-center">
          <span className="md:text-base text-sm">{pkg.name}</span>
          <Badge className="bg-blue-500 text-white rounded-md">
            {pkg.serviceCategory}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="text-sm text-gray-600 space-y-2">
        <div className="flex justify-between">
          <span className="font-medium text-gray-800">Package Price:</span>
          <span className="text-gray-700">
            {pkg.discountedPrice ? (
              <>
                <span className="font-semibold">
                  Rs. {pkg.discountedPrice}
                </span>{" "}
                <span className="line-through text-gray-400">
                  Rs. {pkg.price}
                </span>
              </>
            ) : (
              <>Rs. {pkg.price}</>
            )}
          </span>
        </div>

        {(pkg.delivery || pkg.revision || pkg.support) && (
          <div className="space-y-1">
            {pkg.delivery && (
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Delivery:</span>
                <span>{pkg.delivery}</span>
              </div>
            )}
            {pkg.revision && (
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Revision:</span>
                <span>{pkg.revision}</span>
              </div>
            )}
            {pkg.support && (
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">Support:</span>
                <span>{pkg.support}</span>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-between">
          <span className="font-medium text-gray-800">Created:</span>
          <span> {moment(pkg.createdAt).format("MMM Do YYYY")}</span>
        </div>

        {/* Actions */}
        <div className="w-full flex justify-between items-start pt-4 gap-2">
          <Badge
            className={`${
              pkg.isActive ? "bg-green-500" : "bg-red-500"
            } text-white rounded-md`}
          >
            {pkg.isActive ? "Active" : "Inactive"}
          </Badge>{" "}
          <div className="flex gap-2">
            <Link href={`/dashboard/pricing/edit/${pkg.id}`}>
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
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. It will permanently remove
                    this package.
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
  );
};

export default DashboardPackageCard;
