import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const CompanyObjectives = () => {
  return (
    <div className="border-t border-b">
      <div className="container py-10 flex flex-col w-full items-start justify-center">
        <div
          className={
            `text-[#242424] font-[700] text-[36px] ` + sourceserifprofont
          }
        >
          Our Objective
        </div>
        <div
          className={
            "grid grid-cols-1 md:grid-cols-2 w-full gap-4 mt-4 font-[400] text-[16px] text-[#393939] leading-7 " +
            poppinsfont
          }
        >
          <div>
            At Nest Nepal, we're more than just a hosting company. We are your
            partners in navigating the complexities of the digital world. Our
            objective is to provide a secure, dependable, and innovative
            platform where your digital presence can flourish.
          </div>
          <div>
            Let us help you build your digital nest with Nest Nepal—where your
            online success begins.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyObjectives;
