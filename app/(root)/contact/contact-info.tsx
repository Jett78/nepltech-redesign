import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";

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
            <h2 className="md:text-3xl text-2xl font-semibold">Get in Touch</h2>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="fluent:call-48-regular" width="24" height="24" />
              </span>
              <span className="font-medium text-base text-zinc-800">
                +977-9898989898
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="mdi-light:email" width="24" height="24" />{" "}
              </span>
              <span className="font-medium text-base text-zinc-800">
                nepaltech@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-full bg-green-200">
                <Icon icon="humbleicons:location" width="24" height="24" />{" "}
              </span>
              <span className="font-medium text-base text-zinc-800">
                kumaripati,lalitpur
              </span>
            </div>
            <p className="md:text-base text-sm ">
              {" "}
              We are available Sunday through Friday during working hours.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="md:text-3xl text-2xl  font-semibold">
              Looking for Job?
            </h2>
            <p className="md:text-base text-sm ">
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
          </div>
        </div>
        <div className="col-span-4 h-fit sticky top-26">
          <h2 className="md:text-3xl text-2xl font-semibold">
            Fill Out This <span className="text-gradient  ">Form</span>
          </h2>
          <p className="text-lighttext sm:text-base text-sm mt-2">
            You can expect to hear from us within two business days.
          </p>

          <form className="space-y-6 my-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-medium text-sm text-zinc-800">
                Full Name
              </label>
              <input
                type="text"
                name=""
                id=""
                className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-medium text-sm text-zinc-800">
                Email
              </label>
              <input
                type="email"
                name=""
                id=""
                className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-medium text-sm text-zinc-800">
                Contact
              </label>
              <input
                type="number"
                name=""
                id=""
                className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-medium text-sm text-zinc-800">
                Message
              </label>
              <textarea
                name=""
                id=""
                rows={8}
                className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
              />
            </div>

            <button
              name="submit-contact-form"
              className="rounded-full bg-secondarymain/80 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
            >
              <Icon icon="stash:arrow-right-duotone" width="24" height="24" />
              Submit
            </button>
          </form>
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
