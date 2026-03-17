"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";
import SpringModal from "../spring-modal";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

const CourseInquiryForm = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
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
    setSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:3005/v1/course/course-inquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (response.ok) {
        setShowSuccessModal(true);
        setFormData({ name: "", phone: "", email: "" });
        setTimeout(() => {
          setIsOpen(false);
          setShowSuccessModal(false);
        }, 2000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/40">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="relative sm:w-[23em] w-[calc(100%-1rem)] mx-auto lg:p-6 p-4 bg-secondarymain/90 border-4 border-white rounded-md "
      >
        <button
          name="close-btn"
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute top-1 right-1 ease-in-out duration-300 hover:text-red-400 text-white"
        >
          <Icon icon="ic:round-cancel" width="24" height="24" />
        </button>

        <div className="text-center mb-6">
          <h2 className=" font-extrabold tracking-wide md:text-4xl text-2xl text-white ">
            Get <span className="text-green-400"> 30%</span> Off
          </h2>
          <p className="sm:text-sm text-xs text-zinc-200 mt-3">
            Fill out the form to claim your 30% off discount on the SEO Course
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <SpringModal
            isOpen={showSuccessModal}
            setIsOpen={setShowSuccessModal}
            message="Thank you for your inquiry. We will contact you soon!"
          />

          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />

          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@gmail.com"
            required
          />

          <Input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="98-########"
            required
          />

          <Button
            type="submit"
            disabled={submitting}
            className="w-full py-2 font-semibold px-4 bg-green-400 hover:bg-green-500 ease-in-out duration-300"
          >
            {submitting ? (
              <div className="flex gap-2 items-center justify-center">
                <Loader className="animate-spin h-4 w-4" />
                Submitting
              </div>
            ) : (
              "Submit"
            )}
          </Button>
        </form>

        {submitting && (
          <div className="absolute inset-0 flex items-center justify-center backdrop-blur-sm bg-white/60 rounded-md">
            <div className="flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-lg">
              <Loader className="animate-spin h-6 w-6 text-green-500 mb-2" />
              <p className="text-sm text-gray-700 font-medium">
                Submitting your inquiry...
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default CourseInquiryForm;
