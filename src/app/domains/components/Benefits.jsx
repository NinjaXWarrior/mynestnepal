import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Benefits = () => {
  return (
    <div className="container w-full flex items-center justify-center flex-col pt-4">
      <h2
        class={
          "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] " +
          sourceserifprofont
        }
      >
        So, What do you Get ?
      </h2>

      <div
        className={
          "mt-2 text-[#707070] font-[500] text-[16px] max-w-[1000px] text-center w-full " +
          poppinsfont
        }
      >
        Domain Registration in Nepal offers a convenient and secure way to
        establish your online presence, customized to the needs of local
        businesses and individuals.
      </div>
    </div>
  );
};

export default Benefits;
