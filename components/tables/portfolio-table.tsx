"use client";
import { Portfolio } from "@/types/portfolio";
import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import moment from "moment";
import { useRouter } from "next/navigation";
import { portfolioService } from "@/services/portfolio-service";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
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
import { Icon } from "@iconify/react";

const PortfolioTable = ({ por }: { por: Portfolio }) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      await portfolioService.deletePortfolio(por?.id || "");
      toast.success(MESSAGES.PORTFOLIO.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <>
      <TableRow>
        <TableCell>{por.title}</TableCell>
        <TableCell>{por.projectCategory}</TableCell>

        <TableCell className="hidden md:table-cell">
          <Image
            src={por.imageUrl}
            alt="portfoliio-card"
            width={100}
            height={100}
            loading="lazy"
            className="w-[7em] h-[4em] object-contain"
          />
        </TableCell>
        <TableCell className="hidden md:table-cell">
          {por.isPublished ? (
            <Badge className="bg-green-500/20 text-green-400">Active</Badge>
          ) : (
            <Badge className="bg-red-500/20 text-red-400">Inactive</Badge>
          )}
        </TableCell>

        <TableCell className="hidden md:table-cell">
          {moment(por.createdAt).format("MMM Do YYYY")}
        </TableCell>

        <TableCell>
          {" "}
          <div className="flex items-center gap-1">
            <Link href={`/dashboard/portfolio/edit/${por.id}`}>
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
        </TableCell>
      </TableRow>
    </>
  );
};

export default PortfolioTable;
