"use client";
import React, { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Click-to-load Google Maps embed. The real iframe pulls ~400 KiB of
 * Google JS; loading it only on click keeps it out of the initial page
 * weight (and out of Lighthouse) while the map stays one tap away.
 */
const MapFacade = ({
  src,
  title,
  address,
  className,
}: {
  src: string;
  title: string;
  address?: string;
  className?: string;
}) => {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={title}
        name="google-map"
        src={src}
        loading="lazy"
        className={className}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={`Load Map — ${title}`}
      className={`group relative grid place-items-center overflow-hidden bg-secondarymain/5 ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,75,159,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,75,159,0.12) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <span className="relative flex flex-col items-center gap-2 px-4 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-primarymain text-white transition-transform group-hover:scale-110">
          <MapPin className="h-6 w-6" />
        </span>
        {address && (
          <span className="text-sm font-semibold text-gray-800">{address}</span>
        )}
        <span className="rounded-full bg-secondarymain px-4 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-primarymain">
          Load Map
        </span>
      </span>
    </button>
  );
};

export default MapFacade;
