"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { ChevronRight, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Modal from "@/components/reusables/Modal";

import { useState } from "react";
import Button from "@/components/reusables/Button";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("affiliates");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container py-12">
        <div className="">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div>
                <p
                  className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}
                >
                  <span className="bg-gradient-to-r from-[#D3E1FF] to-[#EEEFFFE5] backdrop-[40px] px-3 py-2 leading-4 rounded-md">
                    <span className="text-[#577DC5]">Affiliate Program</span>
                  </span>
                </p>
              </div>
              <h1
                className={
                  "font-bold text-[22px] sm:text-4xl lg:text-[45px] md:leading-[50px] max-w-[590px] " +
                  montserratfont
                }
              >
                Nepal’s Top Affiliate Program With Nest Nepal 
              </h1>
              <div className="">
                <p
                  className={
                    "leading-6 sm:leading-7 text-[#393939] text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl py-2 sm:py-3 " +
                    dmsansfont
                  }
                >
                  Earn big by sharing fast, secure, and scalable hosting. And
                  boost your income while empowering websites to perform at
                  their best.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="#program"
                  className={
                    "bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Learn More
                </Link> */}
                <Button
                  href="#program"
                  className="bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white"
                >
                  Learn More
                </Button>
                <div className="flex">
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] rounded-md transition-all ease-in-out duration-300 w-full sm:w-fit whitespace-nowrap border border-black px-6 py-3  " +
                      dmsansfont
                    }
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight size={14} />
                    </span>
                  </button> */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    variant="outline"
                    className="w-full sm:w-fit"
                  >
                    Get a quotation
                  </Button>
                </div>
              </div>
              <div className={"mt-3 sm:mt-6 " + dmsansfont}>
                <div className="flex-wrap md:flex gap-16 text-[#0166FF]">
                  <div className=" flex gap-2">
                    <p className="text-[35px] font-[600] tracking-wide">10k+</p>
                    <p className="text-sm font-[500] flex items-center justify-center">
                      Websites Hosted
                      <br />
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <p className="text-[35px] font-[600] tracking-wide">15k+</p>
                    <p className="text-sm font-[500] flex items-center justify-center">
                      Customer satisfied
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex justify-end items-center rounded-2xl overflow-hidden">
              <Image
                height={700}
                width={700}
                src="/images/optimized/affiliates/heroimage.png"
                alt="Node JS Hosting"
                className="rounded-2xl overflow-hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
