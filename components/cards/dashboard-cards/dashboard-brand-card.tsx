"use client";

import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Badge } from "@/components/ui/badge";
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
import toast from "react-hot-toast";
import { brandService } from "@/services/brand-service";
import { Brand } from "@/types/brand";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";

type Props = {
  brand: Brand;
};

const DashboardBrandCard = ({ brand }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const handleDelete = async () => {
    try {
      await brandService.deleteBrand(brand?.id || "");
      toast.success(MESSAGES.BRAND.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };

  return (
    <div className="hover:shadow-sm transition-all duration-200 p-4 bg-white rounded-md">
      <div className="flex gap-4">
        <Image
          src={brand.imageUrl}
          alt={brand.title}
          width={400}
          height={250}
          className="w-16 h-16 object-contain"
        />
        <div className="space-y-3 w-full">
          <h2 className="text-sm font-medium line-clamp-1">{brand.title}</h2>
          <div className="flex items-center justify-between gap-2">
            <Badge
              className={`${
                brand.isPublished ? "bg-green-500" : "bg-red-400"
              } text-white`}
            >
              {brand.isPublished ? "Active" : "Inactive"}
            </Badge>

            <div className="flex items-center gap-1">
              <Link href={`/dashboard/brands/edit/${brand.id}`}>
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
                      this brand.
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
        </div>
      </div>
    </div>
  );
};

export default DashboardBrandCard;
