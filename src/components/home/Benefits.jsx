import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Benefits = () => {
  return (
    <div
      id="whynest"
      className="container w-full flex items-center justify-center flex-col pt-4"
    >
      <h2
        class={
          "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] max-w-[1200px] " +
          sourceserifprofont
        }
      >
        Navigating the Perks: <span className="text-primaryBlue">Cloud Hosting</span>{" "}
        with Nest Nepal.
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full " +
          poppinsfont
        }
      >
        Embrace the transformative power of Nest Nepal's cloud hosting solutions, integrating seamlessly into your business operations. With advanced security measures ensuring peace of mind, experience unlimited scalability to meet evolving needs with ease.
      </div>
    </div>
  );
};

export default Benefits;
