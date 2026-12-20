"use client";
import PrimaryButton from "@/components/button/primary-button";
import SpringModal from "@/components/spring-modal";
import { MESSAGES } from "@/constants/messages";
import { contactService } from "@/services/inbox-service";
import { Loader } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ContactForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      setLoading(true);

      await contactService.createContact(formData);
      toast.success(MESSAGES.PORTFOLIO.CREATE_SUCCESS);

      setIsOpen(true);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
  };
  return (
    <div className="relative">
      <SpringModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        message="Thank you for your message. We will reply you soon"
      />
      <form onSubmit={handleSubmit} className="space-y-6 my-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="font-medium text-sm text-zinc-800">
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            id="contact-name" name="name"
            onChange={handleChange}
            className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
            maxLength={30}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="font-medium text-sm text-zinc-800">
            Email
          </label>
          <input
            type="email"
            id="contact-email" name="email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
            maxLength={50}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-phone" className="font-medium text-sm text-zinc-800">
            Contact
          </label>
          <input
            type="number"
            id="contact-phone" name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-message" className="font-medium text-sm text-zinc-800">
            Message (max 500 characters)
          </label>
          <textarea
            value={formData.message}
            id="contact-message" name="message"
            onChange={handleChange}
            rows={8}
            className="p-3 border outline-none bg-white  rounded-md  focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
            maxLength={500}
            required
          />
        </div>

        <PrimaryButton title="Submit" type="submit" />

        {loading && (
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
    </div>
  );
};

export default ContactForm;
