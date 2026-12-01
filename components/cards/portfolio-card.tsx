"use client";
import { Portfolio } from "@/types/portfolio";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PortfolioCard = ({ item }: { item: Portfolio }) => {
  return (
    <Link
      href={item?.projectLink || "#"}
      target="_blank"
      onClick={(e) => {
        if (!item?.projectLink) {
          e.preventDefault();
        }
      }}
      className="group relative block overflow-hidden rounded-3xl border border-secondarymain/15 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-secondarymain/40"
    >
      <figure className="relative overflow-hidden">
        <Image
          src={item.imageUrl}
          width={1000}
          height={1000}
          alt={item.title}
          loading="lazy"
          className="h-60 w-full object-cover duration-500 group-hover:scale-110 sm:h-72"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#0B2E5C]/70 via-[#0B2E5C]/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        {item.projectCategory ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-secondarymain backdrop-blur">
            {item.projectCategory}
          </span>
        ) : null}
        <span className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0B2E5C] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View Project
          <ArrowUpRight className="h-3.5 w-3.5 text-primarymain" />
        </span>
      </figure>

      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <h3 className="text-base font-bold text-[#0B2E5C]">{item.title}</h3>
          {item.description ? (
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-zinc-500">
              {item.description}
            </p>
          ) : null}
        </div>
        <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-secondarymain text-white transition duration-300 group-hover:bg-primarymain">
          <ArrowUpRight className="h-4.5 w-4.5" />
        </span>
      </div>

      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-secondarymain to-primarymain transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
};

export default PortfolioCard;
