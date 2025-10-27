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
        className="w-full lg:h-[60vh] md:h-[50vh] h-[40vh] object-cover "
      />

      <article className="bg-white mb-20 md:-mt-40 -mt-20 space-y-4 relative max-w-sm lg:max-w-4xl md:max-w-2xl sm:max-w-lg shadow-sm border mx-auto lg:px-20 md:px-16 px-4 sm:py-10 py-4">
        <p className="text-center text-sm text-secondarymain font-medium">
          Apr 21 , 2025
        </p>
        <h2 className="text-center md:text-4xl sm:text-3xl text-2xl font-semibold">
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
      </article>
    </div>
  );
};

export default page;
