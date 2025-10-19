import Image from "next/image";
import React from "react";
import SocialShare from "../social-share";

const page = () => {
  return (
    <div>
      <Image
        src="https://images.unsplash.com/photo-1663524789641-ac21f6ee2301?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
        alt="avatar"
        width={1000}
        height={1000}
        className="w-full h-[60vh] object-cover "
      />

      <div className="bg-white mb-20 -mt-40 space-y-4 relative max-w-4xl shadow-sm border mx-auto px-20 py-10">
        <p className="text-center text-sm text-secondarymain font-medium">
          Apr 21 , 2025
        </p>
        <h2 className="text-center text-4xl font-semibold">
          How to Build a Scalable Frontend Architecture
        </h2>
        <Image
          src="https://images.unsplash.com/photo-1663524789641-ac21f6ee2301?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="avatar"
          width={1000}
          height={1000}
          className=" h-[50vh] w-full mx-auto my-8 object-cover rounded-md "
        />
        <p>
          {" "}
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
        </p>
        <p>
          {" "}
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
        </p>

        <p>
          {" "}
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non
          risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing in,
        </p>

        <div>
          <SocialShare slug={"slug"} title={"title"} />
        </div>
      </div>
    </div>
  );
};

export default page;
