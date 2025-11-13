import { Button } from "@/components/ui/button";
import { MESSAGES } from "@/constants/messages";
import { careerService } from "@/services/career-service";
import { Career } from "@/types/career";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Openings = async () => {
  let jobs: Career[] = [];

  try {
    jobs = await careerService.fetchAllCareer();
    jobs = jobs.filter((job) => job.isActive === true) || [];
  } catch (error) {
    console.error(MESSAGES.CAREER.ERROR, error);
    jobs = [];
  }
  return (
    <div className="max-w-6xl xl:mx-auto mx-4 min-h-[60vh]">
      <div className="flex flex-col justify-center items-center">
        <h2 className=" sm:text-3xl text-xl font-bold text-center">
          Current <span className="text-primarymain ">Openings</span>
        </h2>
        {jobs.length > 0 && (
          <p className=" mt-2 font-medium text-lighttext text-center  text-xs">
            Do you think you are a good fit? Apply now. We would love to meet
            you.
          </p>
        )}
      </div>

      {jobs.length > 0 ? (
        <div className="md:my-12 my-8 space-y-4 ">
          {jobs.map((job, index) => (
            <div
              key={index}
              className=" bg-white hover:shadow-sm ease-in-out duration-300 md:p-6 p-4 flex flex-wrap gap-4 justify-between items-center"
            >
              <div className="flex flex-wrap items-center gap-4  p-2">
                <span className="p-3 rounded-full bg-blue-300 text-white">
                  {" "}
                  <Icon icon="uit:bag" width="30" height="30" />
                </span>
                <div className="space-y-2">
                  <h2 className=" text-base font-semibold text-zinc-900">
                    {job.title}
                  </h2>

                  <section className="flex items-center gap-4">
                    <div className="flex gap-1 items-center">
                      <Icon
                        icon="ion:location-outline"
                        width="16"
                        height="16"
                        className="text-red-600"
                      />
                      <span className="text-xs font-medium text-lighttext">
                        {job.location}
                      </span>
                    </div>
                    <div className="flex gap-1 items-center">
                      <Icon
                        icon="mdi:work-outline"
                        width="14"
                        height="14"
                        className="text-blue-600"
                      />
                      <span className="text-xs font-medium text-lighttext">
                        {job.type}
                      </span>
                    </div>
                    <div className="flex gap-1 items-center">
                      <Icon
                        icon="ion:pricetag-outline"
                        width="14"
                        height="14"
                        className="text-amber-600"
                      />
                      <span className="text-xs font-medium text-lighttext">
                        {job.salary}
                      </span>
                    </div>
                  </section>
                </div>
              </div>

              <Link href={`/career/${job.id}`}>
                <Button
                  name="apply-now"
                  className="font-medium px-8 bg-green-500 hover:bg-secondarymain   flex cursor-pointer text-xs rounded-full"
                >
                  Apply
                </Button>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[60vh] flex flex-col justify-center items-center my-10">
          <Image src="/nojob.png" alt="no data" width={300} height={300} />
          <h3 className="font-medium md:text-base tracking-wide text-sm  text-primarymain md:w-[50%] mx-auto text-center">
            There are no open positions at the moment, but we encourage you to
            stay tuned for future career opportunities.
          </h3>
        </div>
      )}
    </div>
  );
};

export default Openings;
