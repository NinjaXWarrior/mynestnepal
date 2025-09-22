import React from "react";
import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import { dmsansfont } from "../font/dmsans";
import { montserratfont } from "../font/montserrat";

const NewTailoredSolutions = () => {
  return (
    <div className="bg-[rgb(6,0,22)] lg:bg-[url('/images/optimized/dashain/tailored.png')] lg:h-[1600px] lg:bg-cover lg:bg-center my-20 relative overflow-hidden">
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-28 h-[200px] w-[600px] lg:min-h-[260px] lg:min-w-[1400px] z-[] hidden xl:block bg-[radial-gradient(circle,_rgba(16,_83,_211,_0.4)_0%,_rgba(6,_0,_22,_0.1)_50%,_rgba(6,_0,_22,_0.1)_100%)] rounded-full"></div>
      <div className="container py-8 sm:py-16 text-white flex items-center justify-center flex-col w-full z-[1]">
        <div
          className={
            "text-white font-[500] text-sm sm:text-base md:text-lg px-2 sm:px-4 py-1 rounded-2xl bg-[#246AEF] z-[1] " +
            poppinsfont
          }
        >
          Everything You Need. All from Nest Nepal.
        </div>
        <h2
          className={
            "sm:text-center font-[700] text-[22px] sm:text-4xl lg:text-5xl mt-3 sm:mt-5 text-white sm:leading-[42px] md:leading-[72px] max-w-[1200px] z-[1] " +
            montserratfont
          }
        >
          Tailored Solutions for Every Need
        </h2>
        <h3
          className={
            "mt-2 sm:mt-5 text-[#707070] font-[500] max-w-2xl text-sm sm:text-base md:text-lg sm:text-center w-full leading-7 " +
            dmsansfont
          }
        >
          Whether you're a blogger, a developer, or a business owner, our
          digital solutions are designed to meet your unique needs.
        </h3>
        <div className="">
          <div className="mt-12 md:mt-32 grid grid-cols-1 lg:grid-cols-5 w-full gap-y-8 md:gap-8 md:px-10">
            <div className="col-span-3 md:col-span-2 border-[1px] border-[#181729] bg-[#11101E99] shadow-[0px_1px_7px_0px_#0F1C350A] backdrop-blur-[24px] flex flex-col justify-between rounded-2xl">
              <div className="p-6">
                <p
                  className={
                    "font-[600] text-lg md:text-xl leading-7 " + poppinsfont
                  }
                >
                  For Bloggers
                </p>
                <p
                  className={
                    "text-[#999CB2] font-[500] text-sm sm:text-base leading-6 mt-2 max-w-lg " +
                    dmsansfont
                  }
                >
                  Empower Your Blogging Journey with easy Management and SEO
                  Tools
                </p>
              </div>
              <div className="flex justify-end items-end">
                <Image
                  width={590}
                  height={282}
                  src="/images/optimized/home/ts1.png"
                  alt="first grid"
                />
              </div>
            </div>
            <div className="col-span-3 border-[1px] border-[#181729] bg-[#11101E99] shadow-[0px_1px_7px_0px_#0F1C350A] backdrop-blur-[24px] flex flex-col-reverse lg:flex-col rounded-2xl">
              <div className="flex w-full">
                <Image
                  width={700}
                  height={282}
                  src="/images/optimized/home/ts2.png"
                  alt="second grid"
                  className="w-full"
                />
              </div>
              <div className="p-6">
                <p
                  className={
                    "font-[600] text-lg md:text-xl leading-7 " + poppinsfont
                  }
                >
                  For Developers
                </p>
                <p
                  className={
                    "text-[#999CB2] font-[500] text-sm sm:text-base leading-6 mt-2 max-w-md " +
                    dmsansfont
                  }
                >
                  Streamline Your Workflow with Powerful Development Tools and
                  Staging Environments
                </p>
              </div>
            </div>
            <div className="col-span-3 border-[1px] border-[#181729] bg-[#11101E99] shadow-[0px_1px_7px_0px_#0F1C350A] backdrop-blur-[24px] flex flex-col justify-between rounded-2xl">
              <div className="p-6">
                <p
                  className={
                    "font-[600] text-lg md:text-xl leading-7 " + poppinsfont
                  }
                >
                  For Businesses
                </p>
                <p
                  className={
                    "text-[#999CB2] font-[500] text-sm sm:text-base leading-6 mt-2 max-w-lg " +
                    dmsansfont
                  }
                >
                  We make going digital simple, so your business can focus on
                  what matters most.
                </p>
              </div>
              <div className="">
                <Image
                  width={500}
                  height={282}
                  src="/images/optimized/home/newts3.png"
                  alt="third grid"
                  className="w-full"
                />
              </div>
            </div>
            <div className="col-span-2 border-[1px] border-[#181729] bg-[#11101E99] shadow-[0px_1px_7px_0px_#0F1C350A] backdrop-blur-[24px] flex flex-col-reverse lg:flex-col rounded-2xl">
              <div className="flex items-end justify-center h-full">
                <Image
                  width={550}
                  height={282}
                  src="/images/optimized/home/ts4.png"
                  alt="fouth grid"
                />
              </div>
              <div className="flex flex-col justify-end-end h-full p-6">
                <p
                  className={
                    "font-[600] text-lg md:text-xl leading-7 " + poppinsfont
                  }
                >
                  Website Migration
                </p>
                <p
                  className={
                    "text-[#999CB2] font-[500] text-sm sm:text-base leading-6 mt-2 max-w-lg " +
                    dmsansfont
                  }
                >
                  Transition Your Website with ease using Our Services,
                  Guaranteeing a Seamless Migration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTailoredSolutions;
