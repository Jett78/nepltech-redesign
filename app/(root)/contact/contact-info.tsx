"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";
import ContactForm from "./contact-form";
import { motion } from "framer-motion";
import { useSiteSetting } from "@/lib/use-site-setting";
import { mapEmbedSrc, telHref } from "@/constants/site-defaults";
import MapFacade from "@/components/ui/map-facade";
import { AboutPageContent } from "@/types/about-page";

const ContactInfo = ({ content }: { content: AboutPageContent }) => {
  const { setting } = useSiteSetting();
  return (
    <main className="mb-8 md:space-y-20 space-y-10">
      <section className="grid md:grid-cols-7 gap-8 ">
        <div className="col-span-3 space-y-8">
          <motion.figure
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <Image
              src={content.contactImage}
              width={1000}
              height={1000}
              alt="logo"
              priority
              className="lg:block hidden w-full h-[70vh] object-cover rounded-md"
            />
          </motion.figure>

          <div className="flex flex-col  gap-4">
            <h2 className="md:text-xl text-lg font-semibold">{content.contactInfoTitle}</h2>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="fluent:call-48-regular" width="24" height="24" />
              </span>
              <a
                href={telHref(setting.phoneNumber)}
                className="font-medium text-sm text-zinc-800"
              >
                {setting.phoneNumber}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="mdi-light:email" width="24" height="24" />{" "}
              </span>
              <a
                href={`mailto:${setting.contactEmail}`}
                className="font-medium text-sm text-zinc-800"
              >
                {setting.contactEmail}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="humbleicons:location" width="24" height="24" />{" "}
              </span>
              <span className="font-medium text-sm text-zinc-800">
                {setting.address}
              </span>
            </div>
            <p className="md:text-sm text-xs ">{content.contactAvailability}</p>
          </div>

          {/* <div className="space-y-4">
            <h2 className="md:text-xl text-lg  font-semibold">
              Looking for Job?
            </h2>
            <p className="md:text-sm text-xs ">
              We are looking for a talented and motivated individual to join our
              team.
            </p>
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
          </div> */}
        </div>
        <div className="col-span-4 h-fit sticky top-26">
          <h2 className=" md:text-2xl text-xl font-extrabold text-gray-800">
            {content.contactFormTitle}
          </h2>
          <p className=" mt-2 font-medium text-lighttext  text-xs">
            {content.contactFormSubtitle}
          </p>

          <ContactForm />
        </div>
      </section>

      <div>
        <MapFacade
          title="Nepal Tech Innovations location map"
          src={mapEmbedSrc(setting.googleMap)}
          address={setting.address}
          className="w-full md:h-[70vh] h-[50vh] mx-auto rounded-lg shadow-md"
        />
      </div>
    </main>
  );
};

export default ContactInfo;
