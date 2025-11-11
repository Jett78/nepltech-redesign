import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";
import ContactForm from "./contact-form";

const ContactInfo = () => {
  return (
    <main className="mb-8 md:space-y-20 space-y-10">
      <section className="grid md:grid-cols-7 gap-8 ">
        <div className="col-span-3 space-y-8">
          <Image
            src="https://images.unsplash.com/photo-1507206130118-b5907f817163?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
            width={1000}
            height={1000}
            alt="logo"
            className="lg:block hidden w-full h-[70vh] object-cover rounded-md"
          />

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
                href="mailto:info@nepaltechinnovations.com"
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
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28237.4372563045!2d85.26903907431641!3d27.78884310000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1f001dcf200f%3A0xca48ca5d9313fbe4!2sMystic%20Nepal%20Adventure%20(p.).Ltd!5e0!3m2!1sen!2snp!4v1741168743483!5m2!1sen!2snp"
          loading="lazy"
          height="full"
          className="w-full md:h-[70vh] h-[50vh] mx-auto rounded-lg shadow-md"
        ></iframe>
      </div>
    </main>
  );
};

export default ContactInfo;
