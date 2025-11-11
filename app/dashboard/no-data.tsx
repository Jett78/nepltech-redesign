import Image from "next/image";
import React from "react";

const NoData = () => {
  return (
    <div className="md:h-[75vh] h-[50vh] flex justify-center items-center">
      <Image src="/nodata.png" alt="no data" width={400} height={400} />
    </div>
  );
};

export default NoData;
