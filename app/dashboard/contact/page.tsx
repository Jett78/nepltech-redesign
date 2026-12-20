import React from "react";
import { getAboutPage } from "@/lib/about-page";
import ContactContentForm from "./contact-form";

const ContactContentPage = async () => {
  const content = await getAboutPage();

  return <ContactContentForm initialContent={content} />;
};

export default ContactContentPage;
