"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import moment from "moment";
import { courseService } from "@/services/course-service";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SpringModal from "../spring-modal";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";
import { Icon } from "@iconify/react";

const EnquiryForm = ({
  setOpen,
  title,
  startDate,
}: {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  startDate: string[];
  title: string;
}) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: title,
    address: "",
    startDate: "mm-dd-yyyy", // for dummy initial value right now only
    message: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        ...formData,
        startDate: moment(formData.startDate).format("MM/DD/YYYY"),
      };

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!result.success) {
        console.error(result);
        throw new Error(result.error || "Submission failed");
      }

      setIsOpen(true);
      router.push("/courses");
    } catch (error) {
      toast.error("Submission failed. Please try again.");
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="relative sm:w-3xl  w-[calc(100%-1rem)] md:h-full  h-[35em] md:overflow-clip overflow-y-scroll   mx-auto lg:p-6 p-4 bg-white rounded-md shadow-sm"
    >
      {" "}
      <button
        name="close-btn"
        type="button"
        onClick={() => setOpen(false)}
        className="absolute top-1 right-1  ease-in-out duration-300 hover:text-red-600 text-red-500 "
      >
        <Icon icon="ic:round-cancel" width="24" height="24" />
      </button>
      <form onSubmit={handleSubmit} className="space-y-4">
        <SpringModal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          message="Thank you for your applying. We will contact you soon"
        />
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-1">
            <Label>Full Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@gmail.com"
            />
          </div>
        </section>
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-1">
            <Label>Contact Number</Label>
            <Input
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9800000000"
              required
            />
          </div>
          <div className="space-y-1">
            <Label>Address</Label>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Kathmandu, Nepal"
              required
            />
          </div>
        </section>
        {/* <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-1">
            <Label>Select Start Date</Label>
            <Select
              onValueChange={(value) => {
                setFormData((prev) => ({
                  ...prev,
                  startDate: value,
                }));
              }}
              required
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Select Start Date" />
              </SelectTrigger>
              <SelectContent className="w-full flex flex-col">
                {startDate?.map((item, index) => (
                  <SelectItem key={index} value={item} className="text-black">
                    {moment(item).format("MMM Do YYYY")}{" "}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label>Selected Course</Label>
            <Input
              name="course"
              value={title}
              onChange={handleChange}
              readOnly
            />
          </div>
        </section> */}
        <div className="space-y-1">
          <Label>Message</Label>
          <textarea
            rows={8}
            name="message"
            maxLength={200}
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message here"
            className="outline-none text-sm focus-visible:ring-blue-300 focus-visible:ring-[1px] border rounded-md w-full p-2"
          />
        </div>
        <Button
          type="submit"
          disabled={submitting}
          className=" py-2 px-4 w-fit bg-green-500 hover:bg-secondarymain ease-in-out duration-300"
        >
          {submitting ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Submitting
            </div>
          ) : (
            "Apply Now"
          )}
        </Button>{" "}
        {submitting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/40">
            <div className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-lg">
              <Loader className="animate-spin h-6 w-6 text-green-500 mb-2" />
              <p className="text-sm text-gray-700 font-medium">
                Submitting your application...
              </p>
            </div>
          </div>
        )}
      </form>
    </motion.div>
  );
};

export default EnquiryForm;
