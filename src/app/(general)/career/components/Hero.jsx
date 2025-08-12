"use client";

import React from "react";
import { poppinsfont } from "@/components/font/poppins";
import vacancyData from "./CurrentVacancy.json";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import Button from "@/components/reusables/Button";

const Hero = () => {
  return (
    <div>
      <section>
        <div
          class={
            "text-[22px] sm:text-3xl md:text-5xl font-[600] text-[#E3E3E3] bg-[#1818B3] flex items-center justify-center flex-col text-center pt-10 pb-16 md:pt-[84px] md:pb-[84px] bg-[url(/images/optimized/career/newjourneybg.webp)] bg-bottom bg-no-repeat bg-contain " +
            poppinsfont
          }
        >
          <div className="container">
            <div className="flex w-full items-center justify-center">
              <h1 className="max-w-[800px] sm:leading-[44px] md:leading-[4rem]">
                Shaping the Future of Web Hosting Solutions.
              </h1>
            </div>
            <div className="flex w-full items-center justify-center">
              <div
                className={
                  "font-[400] text-sm sm:text-[16px] mt-4 md:mt-8 pb-4 sm:leading-6 max-w-[900px] " +
                  poppinsfont
                }
              >
                Discover exciting career paths with Nest Nepal, where innovation
                meets excellence in the ever-evolving world of web hosting
                solutions.
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-4">
              {vacancyData.length > 0 && (
                <div
                  className={
                    "bg-[#242424] text-white py-[12px] md:py-[16px] px-[24px] text-[16px] font-[500] w-full sm:w-fit rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    poppinsfont
                  }
                >
                  👋 We are Hiring
                </div>
              )}
              {/* <Link
                href="#currentvacancy"
                className={
                  "font-[400] text-[16px] flex items-center justify-center gap-3 hover:scale-[1.03] w-full sm:w-fit transition-all ease-in-out duration-300 border px-6 py-3 rounded-md " +
                  poppinsfont
                }
              >
                View open Positions
                <MoveUpRight size={18} />
              </Link> */}
              <Button
                href="#currentvacancy"
                variant="whiteoutline"
                className="text-white w-full sm:w-fit"
              >
                View open Positions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
