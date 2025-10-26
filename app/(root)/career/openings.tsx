import { Icon } from "@iconify/react";
import React from "react";

const Openings = () => {
  return (
    <div className="max-w-6xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <h2 className="font-semibold text-4xl ">
          Current <span className="text-gradient ">Openings</span>
        </h2>
        <p className="font-medium text-lighttext mt-2">
          Do you think you are a good fit? Apply now. We would love to meet you.
        </p>
      </div>

      <div className="my-12">
        {vacancy.map((job, index) => (
          <div
            key={index}
            className="border-y p-6 flex justify-between items-center"
          >
            <div className="flex items-center gap-4  p-2">
              <span className="p-2 rounded-full bg-green-200 text-zinc-700">
                {" "}
                <Icon icon="uit:bag" width="24" height="24" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-zinc-900">
                  {job.title}
                </h2>
                <p className="text-lighttext">
                  We are looking for a talented and motivated individual to join
                  our team.
                </p>
              </div>
            </div>

            <button className="font-medium text-secondarymain underline flex cursor-pointer">
              Apply Now
              <span>
                <Icon
                  icon="stash:arrow-up-duotone"
                  width="24"
                  height="24"
                  className="rotate-45"
                />
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Openings;

const vacancy = [
  {
    title: "Senior Frontend Developer",
  },
  {
    title: "Senior Backend Developer",
  },
  {
    title: " DevOps Engineer",
  },
];
