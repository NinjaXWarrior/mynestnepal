"use client";

import Image from "next/image";
import React from "react";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";
import TrustedBy from "./TrustedBy";
import { MoveUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { montserratfont } from "../font/montserrat";
import { dmsansfont } from "../font/dmsans";
import { cn } from "@/lib/utils";

const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("web-hosting");

  return (
    <div>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="text-[#424B57] bg-gradient-to-r from-[#1818B3] to-[#1818B3] relative">
        <div className="container pt-14 lg:py-0 relative">
          <div className="absolute hidden xl:block bottom-0 left-[50%] -translate-x-[50%]">
            <Image
              src={"/images/optimized/hero/hero_lines.svg"}
              width={700}
              height={700}
            />
          </div>
          <div className="text-white absolute bottom-10 left-[50%] -translate-x-[75%] xl:flex items-center justify-center divide-x-2 hidden">
            <div className="flex flex-col items-center justify-center pe-4">
              <div className={`${dmsansfont} text-[26px] font-[700]`}>
                10,000 +
              </div>
              <div className={`${poppinsfont} text-[14px]`}>
                Websites Hosted
              </div>
            </div>
            <div className="flex flex-col items-center justify-center ps-4">
              <div className={`${dmsansfont} text-[26px] font-[700]`}>
                15,000+
              </div>
              <div className={`${poppinsfont} text-[14px]`}>
                Happy Customers
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-7 w-full">
            <div className="flex flex-col items-start justify-center lg:pt-16 pb-16 xl:col-span-3">
              <div className="relative w-fit ">
                <h2
                  className={
                    "whitespace-nowrap font-[500] leading-[21px] text-[14px] text-white w-fit  " +
                    poppinsfont
                  }
                >
                  Buy Web Hosting
                </h2>
              </div>

              <h1
                className={
                  "w-full mt-3 mb-4 font-[700] lg:text-[45px] md:text-[50px] sm:text-[45px] text-[32px] md:text-left lg:text-left relative leading-[48px] non-italic text-white max-w-[500px] md:max-w-[600px] xl:max-w-[500px] " +
                  montserratfont
                }
              >
                Scale the Summit of Hosting Excellence with Nest Nepal
              </h1>
              <div
                className={cn(
                  "text-white text-sm leading-6 max-w-lg",
                  montserratfont
                )}
              >
                Enjoy faster page load times, bulletproof security and 24/7
                friendly support. Join over 10,000+ customers who rely on us for
                a robust online foundation.
              </div>
              <div
                className={`flex flex-col text-white ${poppinsfont} font-[400] text-[14.5px] gap-4 mt-4`}
              >
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/optimized/hero/check.png"}
                    width={15}
                    height={15}
                  />
                  Free Domain and SSL
                </div>
                <div className="flex items-center justify-start gap-2">
                  <Image
                    src={"/images/optimized/hero/check.png"}
                    width={15}
                    height={15}
                  />
                  24/7 Customer support
                </div>
              </div>
              <div
                className={`text-white ${poppinsfont} font-[500] text-[22px] mt-3`}
              >
                Rs.{" "}
                <span className={`${dmsansfont} font-[900] text-[44px]`}>
                  150
                </span>{" "}
                per month
              </div>
              <div className="flex items-center justify-start gap-6 mt-3">
                <Link
                  href={"/web-hosting"}
                  className={`bg-white text-black px-8 py-3 ${poppinsfont} font-[500] text-[14.5px] border border-transparent hover:scale-[1.03] transition-all ease-in-out duration-300 rounded-md`}
                >
                  Buy Now
                </Link>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
            <div className="hidden xl:flex w-full items-end justify-end xl:col-span-4 mt-10 relative">
              <Image
                src="/images/hero/main-hero.png"
                className="z-[1] object-contain"
                alt="guy showing best hosting"
                priority
                fill
                objectFit="contain"
                objectPosition="bottom"
              />
            </div>
          </div>
        </div>
      </section>
      <TrustedBy />
    </div>
  );
};

export default Hero;
