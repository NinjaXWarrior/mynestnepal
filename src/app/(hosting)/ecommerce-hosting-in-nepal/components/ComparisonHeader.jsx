import React from "react";

import { montserratfont } from "@/components/font/montserrat";

const ComparisonHeader = () => {
  return (
    <div
      id="comparision"
      className="w-full flex items-center justify-center flex-col pt-4"
    >
      <h2
        className={
          "text-center font-[700] text-[22px] sm:text-3xl md:text-4xl mt-3 text-[#242424] sm:leading-[44px] md:leading-[72px] max-w-[1200px] " +
          montserratfont
        }
      >
        Detailed Pricing and Features
      </h2>
    </div>
  );
};

export default ComparisonHeader;
