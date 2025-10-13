import ElectricBorder from "@/components/ElectricBorder";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";

const ContactInfo = () => {
  return (
    <main className="my-16 space-y-20">
      <section className="grid grid-cols-6 gap-8 ">
        <div className="col-span-2 space-y-8">
          <Image
            src="https://images.unsplash.com/photo-1507206130118-b5907f817163?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
            width={1000}
            height={1000}
            alt="logo"
            className="w-full h-[70vh] object-cover rounded-md"
          />

          <div className="flex flex-col  gap-4">
            <h2 className="text-3xl font-semibold">Get in Touch</h2>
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
            We are available Sunday through Friday during working hours.
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-semibold">Looking for Job?</h2>
            <p className=" ">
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
        <div className="col-span-4 h-fit sticky top-20">
          <h2 className="text-3xl font-semibold">
            Fill Out This{" "}
            <span className="text-gradient font-serif italic">Form</span>
          </h2>
          <p className="text-lighttext">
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
                placeholder="John Doe"
                className="p-3 border-b outline-none"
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
                placeholder="john@gmail.com"
                className="p-3 border-b outline-none"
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
                placeholder="9800000000"
                className="p-3 border-b outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-medium text-sm text-zinc-800">
                Message
              </label>
              <textarea
                name=""
                id=""
                placeholder="Hello, i would like to know more about your services"
                className="p-3 border-b outline-none"
              />
            </div>

            <ElectricBorder
              color="#29eb1c"
              speed={1}
              chaos={0.2}
              thickness={2}
              style={{ borderRadius: 20 }}
              className="w-fit ease-in-out duration-300 cursor-pointer hover:bg-green-500 hover:text-white "
            >
              <div
                className="px-6 py-2 flex items-center gap-2 text-sm font-medium"
                style={{ margin: "6px 0 0", opacity: 0.9 }}
              >
                Submit
              </div>
            </ElectricBorder>
          </form>
        </div>
      </section>

      <div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28237.4372563045!2d85.26903907431641!3d27.78884310000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1f001dcf200f%3A0xca48ca5d9313fbe4!2sMystic%20Nepal%20Adventure%20(p.).Ltd!5e0!3m2!1sen!2snp!4v1741168743483!5m2!1sen!2snp"
          loading="lazy"
          height="full"
          className="w-full h-[70vh] mx-auto rounded-lg shadow-md"
        ></iframe>
      </div>
    </main>
  );
};

export default ContactInfo;
