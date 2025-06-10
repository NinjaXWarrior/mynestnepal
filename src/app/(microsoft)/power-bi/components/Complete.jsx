import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Plus } from "lucide-react";
import Image from "next/image";
import React from "react";

const Complete = () => {
  return (
    <div className="container py-12">
      <div className="pb-6 sm:pb-12">
        <h1
          className={
            "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center " +
            montserratfont
          }
        >
          Drive Data-Led Growth with Power BI In Nepal
        </h1>
        <p
          className={
            "text-sm md:text-lg font-[500] text-[#202020] sm:leading-[140%] text-center py-2 md:py-4 " +
            dmsansfont
          }
        >
          All the Following Features And more with Microsoft Power BI from Nest
          Nepal.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-8 sm:mt-4 md:mt-0">
        <div className="md:col-span-3 lg:row-span-2 grid grid-rows-1 lg:grid-rows-2 gap-8">
          <div className="bg-[#27ABFE] flex flex-col md:flex-row rounded-2xl">
            <div className="flex flex-col justify-center items-start p-6">
              <p
                className={
                  "font-[700] text-lg md:text-[40px] sm:leading-[100%] text-white " +
                  poppinsfont
                }
              >
                Enable Innovation Through Insight
              </p>
              <p
                className={
                  "text-sm md:text-base font-[500] text-white leading-6 max-w-[377px] pt-2 md:pt-4 " +
                  dmsansfont
                }
              >
                Turn raw data into powerful stories and unlock opportunities
                with advanced analytics and predictive models.
              </p>
            </div>
            <div className="flex justify-center md:justify-end items-end rounded-2xl pr-0 md:pr-6">
              <Image
                src="/images/optimized/power-bi/bulb.png"
                alt="Complete Feature 1"
                width={250}
                height={311}
                className="w-[150px] md:w-auto"
              />
            </div>
          </div>
          <div className="bg-gradient-to-tr from-[#47C1AE] to-[#3A8491] rounded-2xl">
            <div
              className={
                "font-[700] text-lg md:text-[40px] sm:leading-[100%] text-white p-6 " +
                poppinsfont
              }
            >
              Accelerate Data-Driven Transformation
            </div>
            <div className="flex flex-col justify-end items-center sm:px-6">
              <Image
                src={"/images/optimized/power-bi/accelerate.png"}
                alt="Complete Feature 2"
                width={590}
                height={331}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
        <div className="md:col-span-3 md:row-span-2 bg-gradient-to-b from-[#FF7880] to-[#FFA749] rounded-2xl flex flex-col justify-between">
          <div className="p-6">
            <p
              className={
                "font-[700] text-[18px] md:text-[40px] sm:leading-[100%] text-white max-w-lg " +
                poppinsfont
              }
            >
              Enterprise-Grade Data Security
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-white leading-6 max-w-xl pt-2 md:pt-4 " +
                dmsansfont
              }
            >
              Ensure secure data handling, compliance, and access control with
              Power BI’s built-in enterprise security features.
            </p>
          </div>
          {/* <div className="absolute bottom-4 right-4 bg-white h-8 w-8 rounded-full flex justify-center items-center">
            <Plus strokeWidth={3} />
          </div> */}
          <div className="flex items-end justify-end">
            <Image
              src="/images/optimized/power-bi/completebg.png"
              width={365}
              height={365}
              className="w-[200px] md:w-full rounded-2xl"
              alt="Complete Feature 3 Speaker"
            />
          </div>
        </div>
        <div className="md:col-span-4 bg-[#171918] rounded-2xl grid grid-cols-1 md:grid-cols-2 p-6">
          <div className="flex flex-col justify-center items-center order-2 md:order-1">
            <Image
              src="/images/optimized/power-bi/speaker.png"
              width={365}
              height={365}
              className="w-[200px] md:w-auto"
              alt="Complete Feature 3 Speaker"
            />
          </div>
          <div className="flex flex-col justify-center items-start order-1 md:order-2 mb-4 md:mb-0">
            <p
              className={
                "font-[700] text-[18px] md:text-[40px] sm:leading-[100%] text-white " +
                poppinsfont
              }
            >
              Tailored BI Implementations{" "}
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-[#D1D1D1] leading-6 pt-2 md:pt-4 max-w-[345px] " +
                dmsansfont
              }
            >
              Custom Power BI dashboards and setups aligned with your business
              goals, data sources, and reporting needs.
            </p>
          </div>
        </div>

        <div className="md:col-span-2 bg-gradient-to-br from-[#6FB2E6] to-[#C8D2EB] rounded-2xl">
          <div>
            <p
              className={
                "font-[700] text-[18px] md:text-[40px] sm:leading-[100%] text-white p-6 " +
                poppinsfont
              }
            >
              Uncover insights with AI
            </p>
            <Image
              src="/images/optimized/power-bi/hand.png"
              alt="Complete Feature 3"
              width={456}
              height={402}
              className="rounded-b-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complete;
