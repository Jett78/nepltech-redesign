"use client";
import { ServiceItem } from "@/types/service";
import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import Image from "next/image";
import moment from "moment";
import { useRouter } from "next/navigation";
import { serviceService } from "@/services/service-service";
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

const ServiceTable = ({ service }: { service: ServiceItem }) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    try {
      await serviceService.deleteService(service?.id || "");
      toast.success(MESSAGES.SERVICES.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["services"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <>
      <TableRow>
        <TableCell>{service.title}</TableCell>
        <TableCell className="hidden md:table-cell">
          {service.coverImage ? (
            <Image
              src={service.coverImage}
              alt="service-cover"
              width={100}
              height={100}
              loading="lazy"
              className="w-[7em] h-[4em] object-cover rounded"
            />
          ) : (
            <span className="text-zinc-400 text-sm">No image</span>
          )}
        </TableCell>
        <TableCell className="hidden md:table-cell">
          {service.sortOrder}
        </TableCell>

        <TableCell className="hidden md:table-cell">
          {moment(service.createdAt).format("MMM Do YYYY")}
        </TableCell>

        <TableCell>
          {" "}
          <div className="flex items-center gap-1">
            <Link href={`/dashboard/services/edit/${service.id}`}>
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
                    this service.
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

export default ServiceTable;
