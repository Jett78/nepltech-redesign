import { MESSAGES } from "@/constants/messages";
import { careerService } from "@/services/career-service";
import { Career } from "@/types/career";
import { Icon } from "@iconify/react";
import React from "react";
import ApplicationForm from "./application-form";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  let job: Career | null = null;
  try {
    const res = await careerService.fetchById(id);
    job = res.career || res;
  } catch (error) {
    console.error(MESSAGES.CAREER.ERROR, error);
  }

  if (!job) {
    return (
      <main className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Job not found.</p>
      </main>
    );
  }

  const { title, jobDescription, jobRequirement, location, type, salary } = job;
  return (
    <main>
      <div className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")] bg-fixed  bg-cover  h-[50vh]  relative'>
        <div className="bg-gradient-to-br from-red-600/50 to-blue-600/50  absolute inset-0" />
        <div className="text-white z-[1] w-full lg:w-[50%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 text-center space-y-6 flex flex-col items-center">
          <h2 className=" sm:text-3xl text-2xl font-bold leading-[1.2]">
            {title}
          </h2>
          <section className="flex items-center sm:gap-8 gap-4">
            <div className="flex gap-1 items-center">
              <Icon
                icon="ion:location-outline"
                width="20"
                height="20"
                className=""
              />
              <span className="md:text-base text-xs font-medium text-white">
                {location}
              </span>
            </div>
            <div className="flex gap-1 items-center">
              <Icon
                icon="mdi:work-outline"
                width="16"
                height="16"
                className=""
              />
              <span className="md:text-base text-xs font-medium text-white">
                {type}
              </span>
            </div>
            <div className="flex gap-1 items-center">
              <Icon
                icon="ion:pricetag-outline"
                width="16"
                height="16"
                className=""
              />
              <span className="md:text-base text-xs font-medium text-white">
                {salary}
              </span>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-7xl xl:mx-auto mx-4 md:my-16 my-10  grid sm:grid-cols-7 gap-8">
        <section className="sm:col-span-4 col-span-full space-y-8">
          <div className="space-y-4 bg-white p-4">
            <h3 className="font-semibold">Job Description</h3>
            <p
              className="text-sm font-medium text-lighttext"
              dangerouslySetInnerHTML={{ __html: jobDescription }}
            />
          </div>
          <div className="space-y-4 bg-white p-4">
            <h3 className="font-semibold">Job Requirement</h3>
            <p
              className="text-sm font-medium text-lighttext"
              dangerouslySetInnerHTML={{ __html: jobRequirement }}
            />
          </div>
        </section>

        <section className="sm:col-span-3 col-span-full w-full sticky top-20 flex flex-col space-y-4  p-4 h-fit border bg-white items-center ">
          <ApplicationForm />
        </section>
      </div>
    </main>
  );
};

export default page;
