import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const ComparisonHeader = () => {
  return (
    <div
      id="comparision"
      className="w-full flex items-center justify-center flex-col pt-4"
    >
      <div
        className={
          "text-[#1818B3] px-2 py-1 mt-5 rounded-lg border border-[#1818b3] " +
          poppinsfont
        }
      >
        Find Your Ideal Nest
      </div>
      <h2
        class={
          "text-center font-[700] text-4xl md:text-5xl mt-3 text-[#242424] leading-[42px] md:leading-[72px] max-w-[1200px] " +
          sourceserifprofont
        }
      >
        Detailed Pricing and Features
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full leading-7 " +
          poppinsfont
        }
      >
        Experience Enhanced Digital Presence and Superior Performance with Nest
        Nepal's Ecommerce Hosting: Offering Unmatched Reliability, Blazing Fast
        Speeds, and Robust Security to Power Your Online Success.
      </div>
    </div>
  );
};

export default ComparisonHeader;
