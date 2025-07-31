import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Why = () => {
  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="hidden xl:flex justify-center items-center">
          <Image
            src={"/images/optimized/microsoft-partner/why.png"}
            alt="Nest Logo"
            width={610}
            height={610}
          />{" "}
        </div>
        <div className="flex flex-col justify-center">
          <h2
            className={
              "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[44px] sm:!leading-[130%] text-[#12141D] " +
              montserratfont
            }
          >
            Why Choose <span className="text-[#0067B8]"> Nest Nepal </span>as
            Your Microsoft Partner in Nepal?
          </h2>
          <div className="flex gap-4 mt-10">
            <div>
              {" "}
              <Image
                src={"/images/optimized/microsoft-partner/point1.png"}
                alt="Microsoft-Certified Expertise Logo"
                width={37}
                height={37}
              />
            </div>
            <div className="flex flex-col">
              <h3
                className={
                  "font-[600] text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] " +
                  poppinsfont
                }
              >
                Microsoft-Certified Expertise
              </h3>
              <p
                className={
                  "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 " +
                  dmsansfont
                }
              >
                Team of Microsoft-certified professionals with expertise across
                Microsoft 365, Defender, Copilot, and Power BI
              </p>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <div>
              {" "}
              <Image
                src={"/images/optimized/microsoft-partner/logo.png"}
                alt="Microsoft Solutions Logo"
                width={37}
                height={37}
              />
            </div>
            <div className="flex flex-col">
              <h3
                className={
                  "font-[600] text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] " +
                  poppinsfont
                }
              >
                Complete Microsoft Solutions{" "}
              </h3>
              <p
                className={
                  "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 " +
                  dmsansfont
                }
              >
                End-to-end deployment from setup to licensing, including
                tailored solutions for businesses, startups, and IT teams.
              </p>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <div>
              {" "}
              <Image
                src={"/images/optimized/microsoft-partner/point3.png"}
                alt="Local Support Logo"
                width={37}
                height={37}
              />
            </div>
            <div className="flex flex-col">
              <h3
                className={
                  "font-[600] text-lg sm:text-xl lg:text-2xl sm:leading-[100%] text-[#434343] " +
                  poppinsfont
                }
              >
                Local Support, Microsoft Standards{" "}
              </h3>
              <p
                className={
                  "text-sm sm:text-base lg:text-lg sm:leading-7 text-[#404040] max-w-[488px] pt-2 " +
                  dmsansfont
                }
              >
                Nepal-based priority support with quick response times and
                genuine Microsoft licensing
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Why;
