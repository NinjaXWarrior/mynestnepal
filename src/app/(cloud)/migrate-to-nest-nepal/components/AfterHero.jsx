import Link from "next/link";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";

const AfterHero = () => {
  return (
    <div>
      <div className="container mt-4">
        <div className="flex flex-col md:flex-row gap-6 w-full items-center justify-between">
          <div
            className={
              "bg-[#F4F4F4] rounded-[24px] max-w-[450px] flex items-center justify-center p-[12px] gap-4 " +
              poppinsfont
            }
          >
            <Link
              href="#benefits"
              className="md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] hover:bg-[#F68536] text-black hover:text-white rounded-[16px] transition-all ease-in-out duration-300"
            >
              Benefits
            </Link>
            <Link
              href="#whynest"
              className="md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] hover:bg-[#F68536] text-black hover:text-white rounded-[16px] transition-all ease-in-out duration-300"
            >
              Why Nest Nepal?
            </Link>
            <Link
              href="#faqs"
              className="md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] hover:bg-[#F68536] text-black hover:text-white rounded-[16px] transition-all ease-in-out duration-300"
            >
              FAQ
            </Link>
          </div>
          <div
            className={
              "flex items-center justify-center gap-4 font-[400] " + poppinsfont
            }
          >
            <Link
              href="#plans"
              className="bg-[#F68536] hover:bg-[#ffa05c] border border-[#F68536] md:py-[16px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] rounded-[8px] text-white transition-all duration-300 ease-in-out"
            >
              Plans and Pricing
            </Link>
            <Link
              href="#comparision"
              className="bg-white border hover:bg-[#F68536] hover:text-white border-[#F68536] md:py-[16px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] rounded-[8px] text-[#F68536] transition-all duration-300 ease-in-out"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AfterHero;
