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
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";
import { Tutor } from "@/types/tutor";
import { tutorService } from "@/services/tutorService";

type Props = {
  tutor: Tutor;
};

const DashboardTutorCard = ({ tutor }: Props) => {
  const router = useRouter();
  const handleDelete = async () => {
    try {
      await tutorService.deleteTutor(tutor?.id || "");
      toast.success(MESSAGES.TUTOR.DELETE_SUCCESS);
      router.refresh();
    } catch (error) {
      if (error instanceof Error) toast.error(error.message);
    }
  };
  return (
    <Card
      key={tutor.id}
      className=" hover:shadow-sm  transition-all duration-300  rounded-md p-3"
    >
      <div className="flex gap-4 items-center">
        <Image
          src={tutor.avatar}
          alt="Testimonial"
          width={100}
          height={100}
          className="rounded-full h-16 w-16 object-contain"
        />
        <div>
          <h3 className="text-lg font-semibold text-zinc-800">{tutor.name}</h3>
          <p className="text-sm font-medium text-zinc-500">{tutor.role}</p>
        </div>
      </div>

      <CardContent className="text-sm text-gray-600 space-y-2 p-2">
        <div className="space-y-1 text-sm font-medium text-zinc-600">
          <p>
            <span className="font-medium text-zinc-700">Email:</span>{" "}
            {tutor.email}
          </p>
          <p>
            <span className="font-medium text-zinc-700">Contact:</span> {""}
            {tutor.phone}
          </p>
          <p>
            <span className="font-medium text-zinc-700">Experience:</span> {""}
            {tutor.experience}
          </p>
        </div>
        {/* Actions */}
        <div className="flex justify-end items-center gap-3 pt-3 border-t mt-3">
          <Link href={`/dashboard/tutors/edit/${tutor.id}`}>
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

export default DashboardTutorCard;
