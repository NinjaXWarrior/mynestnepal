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
          "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] max-w-[900px] " +
          sourceserifprofont
        }
      >
        Advanced <span className="text-primaryBlue">Python & Django</span>{" "}
        Hosting
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full " +
          poppinsfont
        }
      >
        Unleash Your Python Projects with High-Performance Hosting Features
      </div>
    </div>
  );
};

export default Benefits;
