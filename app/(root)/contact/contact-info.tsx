"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";
import ContactForm from "./contact-form";
import { motion } from "framer-motion";

const ContactInfo = () => {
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
                href="tel:015922332"
                className="font-medium text-sm text-zinc-800"
              >
                01-5922332
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="mdi-light:email" width="24" height="24" />{" "}
              </span>
              <a
                href="mailto:info@nepaltechinnovations@gmail.com"
                className="font-medium text-sm text-zinc-800"
              >
                info@nepaltechinnov.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="humbleicons:location" width="24" height="24" />{" "}
              </span>
              <span className="font-medium text-sm text-zinc-800">
                Kumaripati, Lalitpur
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
          <h2 className=" md:text-2xl text-xl font-semibold">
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
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4958153073253!2d85.3151778753565!3d27.67106667620333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17000477c865%3A0xc8d8ea8f33bee317!2sNepal%20Tech%20Innovations%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1762856675835!5m2!1sen!2snp"
          loading="lazy"
          height="full"
          className="w-full md:h-[70vh] h-[50vh] mx-auto rounded-lg shadow-md"
        ></iframe>
      </div>
    </main>
  );
};

export default ContactInfo;
