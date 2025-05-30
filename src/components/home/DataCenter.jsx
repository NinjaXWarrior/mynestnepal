import Image from "next/image";
import React from "react";
import { poppinsfont } from "../font/poppins";
import { dmsansfont } from "../font/dmsans";

const DataCenter = () => {
  return (
    <div className="bg-[#F7F7FF]">
      <div className="container grid md:grid-cols-2 gap-8 md:gap-0 py-8">
        <div className="flex items-center justify-center">
          <Image
            src="/images/home/dc1.png"
            alt="datacenter"
            width={450}
            height={450}
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className={`${poppinsfont} font-[700] text-[22px] sm:text-4xl sm:leading-[44px] max-w-[500px]`}>Choose your data center for faster load times !</h2>
          <div className={`${dmsansfont} text-[#707070] font-[400] text-sm sm:text-base max-w-[600px] mt-3 sm:mt-4`}>
            We provide unparalleled global reach to our web hosting service
            buyers. We offer superior web hosting solutions with robust data
            centers in the USA, Canada, the United Kingdom, Singapore,
            Australia, and other locations.
            <br />
            <br />
            Get unmatched performance and minimal latency by hosting at a data
            center location closest to your audience.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataCenter;
