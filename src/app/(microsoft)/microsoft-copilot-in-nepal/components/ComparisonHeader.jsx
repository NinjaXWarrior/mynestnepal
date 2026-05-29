import React from "react";

import { montserratfont } from "@/components/font/montserrat";

const ComparisonHeader = () => {
  return (
    <div className="w-full flex justify-center flex-col pt-4">
      <h2
        className={
          "text-start font-bold text-[22px] sm:text-3xl md:text-4xl mt-3 text-[#242424] sm:leading-[44px] md:leading-[72px] max-w-[1200px] " +
          montserratfont
        }
      >
        Detailed tech specs for all your plans !
      </h2>
    </div>
  );
};

export default ComparisonHeader;
