"use client";
import NoData from "@/app/dashboard/no-data";
import PrimaryButton from "@/components/button/primary-button";
import CardSwap, { CardSwapItem } from "@/components/ui/card-swap";
import { Portfolio } from "@/types/portfolio";
import { Globe } from "lucide-react";
import React, { useRef } from "react";

const RecentWorksSwap = ({ portfolio }: { portfolio: Portfolio[] }) => {
  const frontRef = useRef(0);

  const items: CardSwapItem[] = portfolio.slice(0, 6).map((item) => ({
    title: item.title,
    image: item.imageUrl,
    icon: <Globe size={14} strokeWidth={1.8} />,
  }));

  const handleCardClick = (index: number) => {
    if (index !== frontRef.current) return;
    const link = portfolio[index]?.projectLink;
    if (link) window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-6">
      {/* Left — heading and copy */}
      <div className="text-center lg:text-left">
        <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
          Our Portfolio
        </span>
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
          Recent <span className="text-primarymain">Works</span>
        </h2>
        <span className="mt-5 flex justify-center gap-1.5 lg:justify-start">
          <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
          <span className="h-1.5 w-5 rounded-full bg-primarymain" />
        </span>
        <p className="mx-auto mt-4 max-w-md text-sm font-medium leading-relaxed text-lighttext lg:mx-0">
          A look at some of the websites, apps and brands we have recently
          designed and built for our clients. Drag or fling the front card,
          or click a card behind to bring it forward.
        </p>
        <div className="mt-8 flex justify-center lg:justify-start">
          <PrimaryButton title="View All Works" href="/portfolio" />
        </div>
      </div>

      {/* Right — card swap stack */}
      <div className="relative h-[480px] sm:h-[540px] lg:h-[600px]">
        {portfolio.length > 0 ? (
          <CardSwap
            items={items}
            width={460}
            height={340}
            cardDistance={60}
            verticalDistance={70}
            depth={90}
            skewAmount={6}
            visibleCards={4}
            cardRadius={18}
            delay={4000}
            speed={1}
            bounce={0.5}
            parallax={0.55}
            hoverSpread={0.16}
            dim={0.45}
            autoplay
            pauseOnHover
            draggable
            theme="light"
            onChange={(index) => {
              frontRef.current = index;
            }}
            onCardClick={handleCardClick}
          />
        ) : (
          <NoData />
        )}
      </div>
    </div>
  );
};

export default RecentWorksSwap;
