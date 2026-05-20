"use client";

import { StarIcon, Infinity, ClockArrowUp } from "lucide-react";
import Image from "next/image";

export default function WindowVpsFeatureGrid() {
  return (
    <section className="bg-white ">
      <div className=" space-y-5 text-center mb-[4rem] consitent">
        <h3 className=" font-semibold text-[38px] md:text-[48px] leading-[100%]">
          Why Choose our Window VPS Hosting?
        </h3>
        <p className=" text-[14px] leading-[140%] lg:leading-[100%] md:text-[18px] paragraph text-center">
          All of our Window Vps Hosting plans have the following features
        </p>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {/* ── Card 1: */}
        <div
          className="relative  rounded-3xl w-full  flex flex-col justify-between min-h-[450px] col-span-1 "
          style={{
            background:
              "linear-gradient(223deg, #072C57 62.28%, #0F55A6 100.44%), #001329",
          }}
        >
          <div className="relative z-10 flex flex-col gap-4 justify-between h-full w-full px-8">
            <section className=" mt-7 text-white ">
              <h3 className=" text-[24px] font-semibold ">
                Cost Effective Efficiency{" "}
              </h3>
              <p className=" text-[17px]  leading-relaxed tracking-[-0.5px] text-[#D6D6D6] ">
                Experience next-level speed and good performance built for
                high-traffic websites.
              </p>
            </section>
            <Image
              height={237}
              width={237}
              className=" object-contain w-[237px] h-auto mx-auto lg:w-[330px]"
              src="/images/optimized/nepal-vps/grdi1.png"
              alt="Cost Effective Efficiency"
            />
          </div>
        </div>

        {/* ── Card 2 */}
        <div
          className=" rounded-3xl flex flex-col lg:flex-row gap-3 items-center px-5 md:px-6 xl:px-10 gap-x-6 min-h-[428px] lg:min-h-[450px] col-span-1 lg:col-span-2 relative"
          style={{
            background:
              "linear-gradient(129deg, #71ABDB 4.22%, #2D9DFF 72.51%), #5397F5",
          }}
        >
          <section className="flex flex-col gap-4 py-5 md:py-7 col-span-1 justify-center lg:w-[50%]">
            <h3 className="text-[24px] font-semibold leading-[100%]  text-white">
              Effortless Migration{" "}
            </h3>
            <p className="text-white text-[17px] leading-relaxed xl:max-w-[80%]">
              Assistance with migrating your existing website or application to
              Nest Nepal's VPS hosting
            </p>
          </section>

          <Image
            width={366}
            height={364}
            src="/images/optimized/nepal-vps/grid2.png"
            className="  h-auto w-[324px] xl:w-[460px] z-[2] mt-auto lg:mt-0"
            alt="Cost Effective Efficiency"
          />
        </div>

        {/* ── Card 3 */}
        <div className="bg-[#EBEBEB] rounded-3xl gap-4 px-6 lg:px-10 xl:px-16 pt-8 xl:pt-10 grid grid-cols-1 items-start  min-h-[400px] lg:min-h-[450px] col-span-1 lg:col-span-2 relative overflow-hidden">
          <div className="col-span-1  relative z-[2]">
            <h3 className="text-gray-900 text-[24px] font-semibold leading-[120%] my-3">
              Cost Effective Solution
            </h3>
            <p className=" text-[16px] leading-relaxed lg:max-w-sm">
              Get enterprise-grade performance without breaking the budget with
              our affordable VPS hosting options.
            </p>
          </div>

          <Image
            quality={90}
            width={508}
            height={525}
            src="/images/optimized/nepal-vps/grid3.png"
            className=" object-contain z-[1] mt-auto mr-auto h-auto w-[340px] lg:w-[450px] xl:w-[620px] z-[2] "
            alt="Cost Effective Efficiency"
          />
        </div>

        {/* ── Card 4 */}
        <div className="relative  min-h-[428px] rounded-3xl flex flex-col justify-between gap-4 overflow-hidden col-span-1 bg-[#FFF0C0]">
          <section className=" h-full flex flex-col justify-between relative z-[2]">
            <div className="relative z-10 text-center p-5">
              <h3 className="text-[#001329] text-[24px] font-semibold leading-tight my-3">
                Branded Email Services{" "}
              </h3>
              <p className="text-[#001329] text-[18px] leading-[24px] w-[90%] mx-auto ">
                Options to set up professional email addresses associated with
                your domain.
              </p>
            </div>
          </section>
          <Image
            width={336}
            height={220}
            src="/images/optimized/nepal-vps/grid4.png"
            alt="Cost Effective Efficiency"
            className=" w-[288px] lg:w-[460px] h-auto mx-auto mt-auto"
          />
        </div>
      </div>
    </section>
  );
}
