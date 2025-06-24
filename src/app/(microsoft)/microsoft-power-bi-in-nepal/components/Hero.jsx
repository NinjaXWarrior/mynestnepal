
"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { LineChart, MoveUpRight, Phone, RefreshCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("vps");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="my-3 container">
        <div className="grid grid-cols-1 xl:grid-cols-2 relative">
          <div className="flex flex-col justify-center">
            <div className="">
              <div
                className={
                  "mb-5 font-[600] leading-4 text-xs bg-[#FFF7D3] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                <span className="text-[#E9BD05]">Power BI</span>
              </div>
              <h1
                className={
                  "font-[700] text-[22px] text-black sm:text-3xl md:text-4xl lg:text-[50px] lg:leading-[120%] md:leading-[50px] max-w-2xl  " +
                  montserratfont
                }
              >
                <span className="text-[#E9BD05]">Power BI</span> in Nepal : Your
                Insight-Led Growth Starts Here
              </h1>

              <p
                className={
                  "text-[#000000] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Grow your enterprise with our scalable hosting plans and
                software solutions, hand-crafted to uplift your business to the
                next level.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className={
                    "bg-gradient-to-r from-[#FBCD2A] to-[#E9BD05] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap "+ dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-gradient-to-r from-[#FBCD2A] to-[#E9BD05] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  aria-haspopup="dialog"
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-2 sm:gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  className=""
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            <div className={"mt-6 sm:mt-10 " + dmsansfont}>
              <div className="grid grid-cols-1 md:grid-cols-2  md:pr-8 gap-4 md:gap-8 text-[#444444]">
                <div className="flex flex-col gap-1 sm:gap-2 bg-[#FFF5D2] border-[2px] border-[#FFF5D2] p-4 rounded-xl font-montserrat items-start">
                  <LineChart size={40} color="#FBCD2A" strokeWidth={2.5} />
                  <p className="text-lg md:text-[24px] font-[700] tracking-wide text-[#473700]">
                    321%
                  </p>
                  <p className="text-sm font-[500] text-[#473700]">
                    Return On Investment
                  </p>
                </div>
                <div className="flex flex-col gap-1 sm:gap-2 bg-[#FFF5D2] border-[2px] border-[#FFF5D2] p-4 rounded-xl font-montserrat items-start">
                  <RefreshCw size={40} color="#FBCD2A" strokeWidth={2.5} />
                  <p className="text-lg md:text-[24px] font-[700] tracking-wide text-[#473700]">
                    $38.48M
                  </p>
                  <p className="text-sm font-[500] text-[#473700]">
                    Total Benefit Over 3 Years
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden xl:block">
            <Image
              src={"/images/optimized/power-bi/power_bi_hero.png"}
              height={600}
              width={600}
              alt="Power-BI-Hero"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;