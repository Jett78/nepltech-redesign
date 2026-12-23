import React from "react";
import Link from "next/link";
import { SearchCheck } from "lucide-react";

const FreeAuditBanner = () => {
  return (
    <section className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-md bg-secondarymain px-6 py-8 md:px-10">
        <div className="flex items-start gap-4 text-center md:text-left">
          <span className="hidden md:grid h-12 w-12 flex-none place-items-center rounded-full bg-white/10 text-white">
            <SearchCheck className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-white">
              Get a Free Website Audit
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Instant score for SEO, mobile setup and AI search visibility —
              plus a full manual report from our team, free.
            </p>
          </div>
        </div>
        <Link
          href="/free-audit"
          className="quote-btn flex-none rounded-md bg-white px-6 py-3 text-sm font-semibold text-secondarymain transition-colors hover:bg-primarymain hover:text-white dark:bg-white dark:text-secondarymain"
        >
          Audit My Website
        </Link>
      </div>
    </section>
  );
};

export default FreeAuditBanner;
