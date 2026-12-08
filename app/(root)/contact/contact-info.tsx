"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";
import ContactForm from "./contact-form";
import { motion } from "framer-motion";
import { useSiteSetting } from "@/lib/use-site-setting";
import { mapEmbedSrc, telHref } from "@/constants/site-defaults";

const ContactInfo = () => {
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
              src="https://images.unsplash.com/photo-1703669020883-66f3e77ae929?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              width={1000}
              height={1000}
              alt="logo"
              priority
              className="lg:block hidden w-full h-[70vh] object-cover rounded-md"
            />
          </motion.figure>

          <div className="flex flex-col  gap-4">
            <h2 className="md:text-xl text-lg font-semibold">Get in Touch</h2>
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
            <p className="md:text-sm text-xs ">
              {" "}
              We are available Sunday through Friday during working hours.
            </p>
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
          <h2 className=" md:text-2xl text-xl font-extrabold">
            Fill Out This <span className="text-primarymain  ">Form</span>
          </h2>
          <p className=" mt-2 font-medium text-lighttext  text-xs">
            You can expect to hear from us within two business days.
          </p>

          <ContactForm />
        </div>
      </section>

      <div>
        <iframe
          name="google-map"
          src={mapEmbedSrc(setting.googleMap)}
          loading="lazy"
          height="full"
          className="w-full md:h-[70vh] h-[50vh] mx-auto rounded-lg shadow-md"
        ></iframe>
      </div>
    </main>
  );
};

export default ContactInfo;
