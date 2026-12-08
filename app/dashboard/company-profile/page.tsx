import React from "react";
import { getSiteSetting } from "@/lib/site-setting";
import CompanyProfileForm from "./company-profile-form";

const CompanyProfilePage = async () => {
  const setting = await getSiteSetting();

  return <CompanyProfileForm initialSetting={setting} />;
};

export default CompanyProfilePage;
