"use client"
import CurvedLoop from "@/components/ui/curved-loop";
import React from "react";

const Marquee = () => {
  return (
    <div className=" mb-10">
      <CurvedLoop
        marqueeText="Innovating Nepal’s Digital Future ✦ Building Tech. Empowering Tomorrow ✦ Where Ideas Meet Innovation ✦"
        speed={1}

        curveAmount={0}
        interactive={false}
      />
    </div>
  );
};

export default Marquee;
