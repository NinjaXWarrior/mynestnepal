import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import { WHAT_ARE_AWS_DATA } from "../constant";



const WhatAreAWS = () => {
  return (
    <section className="bg-[linear-gradient(180deg,rgba(241,140,70,0.4)_0%,rgba(255,242,224,0.4)_100%)]">
      <div className="container py-15">
        <div className="w-full grid grid-cols-12 gap-4 lg:gap-0 items-center justify-center">
          <div className="col-span-12 lg:col-span-4">
            <div
              className={
                "font-bold text-[22px] sm:text-4xl text-center lg:text-start sm:leading-[44px] md:leading-[48px] max-w-sm"
              }
            >
              <h2>
                {WHAT_ARE_AWS_DATA.intro.headingMain}
                <span className="text-[#F18C46]">
                  {WHAT_ARE_AWS_DATA.intro.headingHighlight}
                </span>
              </h2>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-1"></div>
          <div
            className={
              "col-span-12 lg:col-span-7 font-normal text-sm sm:text-[16px] text-[#424B57] leading-[28px] text-center lg:text-start "
            }
          >
            {WHAT_ARE_AWS_DATA.intro.description}
          </div>
        </div>
        <div className="mt-20 w-full hidden lg:grid grid-cols-4 gap-8 items-center justify-center relative">
          <div
            className={
              "w-full flex flex-col items-center justify-center gap-4 text-[#242424] text-[70px] font-bold relative "
            }
          >
            01
            <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
          </div>
          <div
            className={
              "w-full flex flex-col items-center justify-center gap-4 text-[#242424] text-[70px] font-bold relative "
            }
          >
            02
            <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
          </div>
          <div
            className={
              "w-full flex flex-col items-center justify-center gap-4 text-[#242424] text-[70px] font-bold relative "
            }
          >
            03
            <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
          </div>
          <div
            className={
              "w-full flex flex-col items-center justify-center gap-4 text-[#242424] text-[70px] font-bold relative "
            }
          >
            04
            <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
          </div>
          <div className="absolute w-[77%] left-[50%] -translate-x-[50%] h-[1px] bg-[#C1C7D0] z-[1]"></div>
        </div>
        <div className="mt-16 lg:mt-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-center justify-center">
          {WHAT_ARE_AWS_DATA.features.map((feature, index) => (
            <div
              key={index}
              className="w-full flex flex-col items-center justify-center gap-4"
            >
              <div>
                <Image
                  src={feature.imgSrc}
                  width={40}
                  height={40}
                  alt={feature.alt}
                />
              </div>
              <h3
                className={
                  "text-center font-medium text-lg sm:text-[20px] text-[#242424] "
                }
              >
                {feature.title}
              </h3>
              <div
                className={
                  "text-center font-[300] text-sm sm:text-[16px] text-[#707070] "
                }
              >
                {feature.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatAreAWS;
