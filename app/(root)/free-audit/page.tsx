import React from "react";
import AuditTool from "./audit-tool";

export const metadata = {
  title: "Free Website Audit",
  description:
    "Get a free instant audit of your website — SEO basics, mobile setup, structured data and AI search visibility, plus a full report from our team.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/free-audit`,
  },
};

const FreeAuditPage = () => {
  return (
    <div className="lg:mt-32 mt-36 max-w-5xl xl:mx-auto mx-4 mb-16">
      <div className="pt-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
          <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
          Free Website Audit
        </span>
        <h1 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
          How Healthy Is Your Website?
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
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
