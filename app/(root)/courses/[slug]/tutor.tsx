import React from "react";
import Image from "next/image";

const Tutor = () => {
  return (
    <div className="  p-4 shadow-sm border-zinc-200 bg-white pb-4  transition ">
      {/* Profile */}
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-full">
          <Image
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
            alt="Tutor"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h3 className="text-base font-semibold text-zinc-800">John Doe</h3>
          <p className="text-sm font-medium text-zinc-500">
            Senior Web Development Tutor
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-2 h-px bg-zinc-100" />

      {/* Info */}
      <div className="space-y-2 text-sm text-zinc-600">
        <p>
          <span className="font-medium text-zinc-700">Email: </span>{" "}
          johndoe@email.com
        </p>
        <p>
          <span className="font-medium text-zinc-700">Contact: </span> +977
          9800000000
        </p>
        <p>
          <span className="font-medium text-zinc-700">Experience: </span> 5+
          Years
        </p>
      </div>
    </div>
  );
};

export default Tutor;
