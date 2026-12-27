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
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";

type Props = {
  portfolio: Portfolio;
};

const DashboardPortfolioCard = ({ portfolio }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      await portfolioService.deletePortfolio(portfolio?.id || "");
      toast.success(MESSAGES.PORTFOLIO.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };

  return (
    <div className="hover:shadow-sm transition-all duration-200 p-4 bg-white rounded-md">
      <div className="flex gap-4">
        <Image
          src={portfolio.imageUrl}
          alt={portfolio.title}
          width={400}
          height={250}
          className="w-16 h-16 object-contain"
        />
        <div className="space-y-3 w-full">
          <h2 className="text-sm font-medium line-clamp-1">
            {portfolio.title}
          </h2>
          <div className="flex items-center justify-between gap-2">
            <Badge
              className={`${
                portfolio.isPublished ? "bg-green-500" : "bg-red-400"
              } text-white`}
            >
              {portfolio.isPublished ? "Active" : "Inactive"}
            </Badge>

            <div className="flex items-center gap-1">
              <Link href={`/dashboard/portfolio/edit/${portfolio.id}`}>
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
                      this portfolio.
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

export default DashboardPortfolioCard;
