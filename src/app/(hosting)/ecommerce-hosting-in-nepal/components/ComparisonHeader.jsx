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
          "text-center font-[700] text-3xl sm:text-4xl mt-3 text-[#242424] leading-[44px] md:leading-[72px] max-w-[1200px] " +
          montserratfont
        }
      >
        Detailed Pricing and Features
      </h2>
    </div>
  );
};

export default ComparisonHeader;
