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
        Empower Your <span className="text-primaryBlue">Node.js </span>
        Endeavors with Advanced Hosting Capabilities.{" "}
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full " +
          poppinsfont
        }
      >
        Unlock the full potential of your Node.js projects with our feature-rich
        hosting platform, designed to elevate performance, security,
        scalability, and developer productivity to new heights.
      </div>
    </div>
  );
};

export default Benefits;
