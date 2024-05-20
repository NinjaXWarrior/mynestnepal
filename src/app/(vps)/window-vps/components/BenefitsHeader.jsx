import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const BenefitsHeader = () => {
  return (
    <div
      id="whynest"
      className="container w-full flex items-center justify-center flex-col pt-4"
    >
      <div
        className={
          "text-[#1818B3] px-2 py-1 mt-5 rounded-lg border border-[#1818b3] " +
          poppinsfont
        }
      >
        Navigating The Perks
      </div>
      <h2
        class={
          "text-center font-[700] text-4xl md:text-5xl mt-3 text-[#242424] leading-[42px] md:leading-[72px] max-w-[1200px] " +
          sourceserifprofont
        }
      >
        <span className="text-primaryBlue">Windows VPS Hosting</span> with Nest
        Nepal.
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full leading-7 " +
          poppinsfont
        }
      >
        Elevate your online presence with Nest Nepal's VPS Hosting. Experience
        unparalleled performance, complete control over your server, and
        unmatched reliability for your website's success and scalability in the
        digital landscape.
      </div>
    </div>
  );
};

export default BenefitsHeader;
