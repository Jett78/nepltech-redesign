"use client";
import EnquiryForm from "@/components/forms/enquiry-form";
import { CourseEligibility, CourseFeature } from "@/types/course";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PrimaryButton from "@/components/button/primary-button";

const Features = ({
  title,
  startDate,
  features,
  eligibility,
}: {
  features: CourseFeature[];
  eligibility: CourseEligibility[];
  title: string;
  startDate: string[];
}) => {
  const [open, setOpen] = useState(false);

  return (
    <main className="space-y-6 bg-white border border-primarymain/20 rounded-md p-4 shadow-xs">
      <div>
        <h3 className="font-semibold">Course Features</h3>

        <div className="space-y-2 my-4">
          {features.map((point, index) => (
            <div key={index} className="flex items-start ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="shrink-0"
              >
                <path
                  fill="#5796ec"
                  d="M12 7a5 5 0 1 1-4.995 5.217L7 12l.005-.217A5 5 0 0 1 12 7"
                />
              </svg>
              <p className="text-sm font-medium text-lighttext">
                {point.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold">Eligibility</h3>

        <div className="space-y-2 my-4">
          {eligibility.map((point, index) => (
            <div key={index} className="flex items-start ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="shrink-0"
              >
                <path
                  fill="#5796ec"
                  d="M12 7a5 5 0 1 1-4.995 5.217L7 12l.005-.217A5 5 0 0 1 12 7"
                />
              </svg>
              <p className="text-sm font-medium text-lighttext">
                {point.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <PrimaryButton
        title="Enroll Now"
        type="submit"
        onClick={() => setOpen(!open)}
      />

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed bg-black/50 backdrop-blur-sm inset-0 h-full w-full z-7"
        />
      )}
      <AnimatePresence>
        {open && (
          <div className="fixed z-8 left-1/2 -translate-x-1/2 top-[55%] -translate-y-1/2  md:w-fit w-full ">
            <EnquiryForm
              setOpen={setOpen}
              title={title}
              startDate={startDate}
            />
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Features;
