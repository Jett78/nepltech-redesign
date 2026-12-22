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
      className="group block"
    >
      <figure className="overflow-hidden rounded-2xl border border-zinc-200">
        <Image
          src={item.imageUrl}
          width={1000}
          height={1000}
          alt={item.title}
          sizes="(max-width: 768px) 100vw, 400px"
          loading="lazy"
          className="h-60 w-full object-cover duration-500 group-hover:scale-105 sm:h-72"
        />
      </figure>

      <div className="flex items-start justify-between gap-3 px-1 pt-4">
        <div>
          <h3 className="text-base font-bold text-gray-800">{item.title}</h3>
          {item.projectCategory ? (
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {item.projectCategory}
            </p>
          ) : null}
        </div>
        <ArrowUpRight className="mt-0.5 h-5 w-5 flex-none text-zinc-300 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primarymain" />
      </div>
    </Link>
  );
};

export default PortfolioCard;
