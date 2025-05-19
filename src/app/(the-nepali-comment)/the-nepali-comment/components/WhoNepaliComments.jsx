import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const WhoNepaliComments = () => {
  return (
    <div className="container my-12">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex items-center justify-center w-full ">
          <Image
            src="/images/optimized/nepali-comments/who.png"
            alt="tnc"
            width={600}
            height={500}
          />
        </div>
        <div className="flex flex-col justify-center items-start">
          <p
            className={
              "font-[700] text-3xl md:text-4xl lg:text-[40px] text-[#303030] leading-[130%] " +
              montserratfont
            }
          >
            Who’s The Nepali Comment?
          </p>
          <p
            className={
              "font-[400] text-sm md:text-base text-[#222222] leading-[150%] pt-5 max-w-[581px] " +
              poppinsfont
            }
          >
            The Nepali Comment is a prominent Nepali YouTube channel created and
            hosted by Mr. Dipesh Tripathi. The channel specializes in
            simplifying complex topics through visually engaging content in the
            Nepali language. It covers various subjects, including current
            affairs, history, geopolitics, finance, and social commentary.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhoNepaliComments;
