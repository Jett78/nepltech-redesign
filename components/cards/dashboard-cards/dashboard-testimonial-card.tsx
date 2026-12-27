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
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";
import { Testimonial } from "@/types/testimonial";
import Image from "next/image";
import { testimonialService } from "@/services/testimonial-service";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";

type Props = {
  tes: Testimonial;
};

const DashboardTestimonialCard = ({ tes }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const handleDelete = async () => {
    try {
      await testimonialService.deleteTestimonial(tes?.id || "");
      toast.success(MESSAGES.TESTIMONIAL.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["testimonials"] });
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <Card
      key={tes.id}
      className=" hover:shadow-sm  transition-all duration-300  rounded-md p-3"
    >
      <div className="flex gap-4 items-center">
        <Image
          src={tes.avatar}
          alt="Testimonial"
          width={100}
          height={100}
          className="rounded-full h-16 w-16 object-cover"
        />
        <div className="flex flex-col ">
          <span className="text-sm font-medium">{tes.name}</span>
          <span className="text-secondarymain font-medium text-xs">
            {tes.designation}
          </span>
        </div>
      </div>

      <CardContent className="text-sm text-gray-600 space-y-2 p-2">
        <p className="line-clamp-3 tracking-wide text-sm font-medium">
          {tes.message}
        </p>

        {/* Actions */}
        <div className="flex justify-end items-center gap-3 pt-3 border-t mt-3">
          <Link href={`/dashboard/testimonials/edit/${tes.id}`}>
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
                  This action cannot be undone. It will permanently remove this
                  package.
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
      </CardContent>
    </Card>
  );
};

export default DashboardTestimonialCard;
