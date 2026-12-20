import React from "react";
import AuditTool from "./audit-tool";

export const metadata = {
  title: "Free Website Audit | Nepal Tech Innovations",
  description:
    "Get a free instant audit of your website — SEO basics, mobile setup, structured data and AI search visibility, plus a full report from our team.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/free-audit`,
  },
};

const FreeAuditPage = () => {
  return (
    <div className="lg:mt-32 mt-26 max-w-5xl xl:mx-auto mx-4 mb-16">
      <div className="text-center space-y-3">
        <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
          Free Website Audit
        </span>
        <h1 className="md:text-4xl text-3xl font-extrabold text-gray-800">
          How Healthy Is Your Website?
        </h1>
        <p className="text-sm text-zinc-500 max-w-2xl mx-auto">
          Enter your website URL and get an instant score covering SEO basics,
          mobile setup, structured data and AI search visibility. Then request
          the full report — our team reviews it manually, free.
        </p>
      </div>

      <div className="mt-10">
        <AuditTool />
      </div>
    </div>
  );
};

export default FreeAuditPage;
