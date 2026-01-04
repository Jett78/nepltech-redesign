import React from "react";
import Image from "next/image";
import { Tutor } from "@/types/tutor";

const TutorProfile = ({ tutor }: { tutor: Tutor }) => {
  return (
    <div className="  p-4 shadow-sm border-zinc-200 bg-white pb-4  transition ">
      {/* Profile */}
      <div className="flex  items-center md:gap-4 gap-2">
        <div className="relative h-16 w-16 overflow-hidden rounded-full shrink-0">
          <Image
            src={tutor.avatar}
            height={200}
            width={200}
            alt="Tutor"
            className="object-cover "
          />
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-800">
            {tutor.name}
          </h3>
          <p className="text-sm font-medium text-zinc-500">{tutor.role}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-2 h-px bg-zinc-100" />

      {/* Info */}
      <div className="space-y-2 text-sm text-zinc-600">
        <p>
          <span className="font-medium text-zinc-700">Email: </span>{" "}
          {tutor.email}
        </p>
        <p>
          <span className="font-medium text-zinc-700">Contact: </span> +977
          {tutor.phone}
        </p>
        <p>
          <span className="font-medium text-zinc-700">Experience: </span>{" "}
          {tutor.experience}
        </p>
      </div>
    </div>
  );
};

export default TutorProfile;
