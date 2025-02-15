"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import Modal from "@/components/reusables/Modal";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="bg-[#F3F3F3] text-[rgb(255,255,255)] relative overflow-hidden">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="xl:flex items-center justify-center hidden relative basis-[45%]">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/microsoft/main.png"
                  alt="microsoft 365 in nepal"
                  width={1225}
                  height={1225}
                  className="z-[1]"
                />
                <div className="hero-image-shadow-secondary right-0 left-0 top-0 bottom-0 m-auto z-[0] absolute"></div>
              </div>

              <div className="bg-white rounded-2xl text-black p-5 absolute left-7 -bottom-4 box-glow flex flex-col z-[2] shadow-xl min-w-[175px]">
                <div
                  className={
                    "font-[600] text-[#4D4D4D] text-[10px] " + poppinsfont
                  }
                >
                  Available Only at
                </div>
                <div
                  className={
                    "font-[600] text-[40px] text-[#407BFF] mt-3 leading-6 text-end pe-3 " +
                    montserratfont
                  }
                >
                  <span className="text-[24px]">Rs.</span>499
                </div>
                <div
                  className={
                    "font-[600] text-[10px] text-[#8E8E8E] w-full text-end pe-3 " +
                    poppinsfont
                  }
                >
                  per month
                </div>
                <s
                  className={
                    "text-[#FFC46C] font-[400] text-[24px] w-full text-center mb-2 " +
                    montserratfont
                  }
                >
                  Rs.999
                </s>
                <div className="w-full" onClick={() => setIsModalOpen(true)}>
                  <button className="bg-primaryBlue w-full h-[38px] rounded-[10px] text-white text-[12px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out">
                    Get a quotation
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center basis-full xl:basis-[55%]">
              <h1
                class={
                  "uppercase font-[400] tracking-wider lg:text-left z-[1] text-[#808080] text-[14px] " +
                  poppinsfont
                }
              >
                MICROSOFT OFFICE 365
              </h1>
              <h2
                class={
                  "text-[#363636] w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic " +
                  sourceserifprofont
                }
              >
                Collaborate, Create &
                <div className="flex items-center w-full justify-start">
                  <div>connect with</div>
                  <Image
                    src="/images/microsoft/logo.png"
                    alt="microsoft 365"
                    width={125}
                    height={125}
                    className="ms-5"
                  />
                </div>
              </h2>
              <div
                className={
                  "font-[400] text-[16px] max-w-[600px] mt-2 text-[#2C2C2C] " +
                  poppinsfont
                }
              >
                Seamless Integration, Robust Security, 24/7 Support: Elevate
                Productivity with Tailored Microsoft 365 Hosting Solutions
                Today.
              </div>
              <div className="flex gap-5 mt-8 items-center justify-center z-[1]">
                <div>
                  <Link
                    href="#plans"
                    className={
                      "bg-primaryBlue hover:bg-secondaryBlue text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
                      poppinsfont
                    }
                  >
                    Check Plans
                  </Link>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className={
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center border-[#3B3B3B] text-[#3B3B3B] border hover:bg-[#3B3B3B] hover:text-[#F3F3F3] transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 mt-10 text-[#2C2C2C]">
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for reliable and secure hosting"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/microsoft/hfi1.png"
                      width={20}
                      height={20}
                      alt="reliable and secure hosting"
                    />
                    Reliable & Secure Hosting
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for cost efficient solutions"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/microsoft/hfi2.png"
                      width={20}
                      height={20}
                      alt="efficient solutions"
                    />{" "}
                    Cost-Efficient Solutions
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for high availability"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/microsoft/hfi3.png"
                      width={20}
                      height={20}
                      alt="high availability"
                    />{" "}
                    High Availability and Uptime
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for export support"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/microsoft/hfi4.png"
                      width={20}
                      height={20}
                      alt="expert support"
                    />{" "}
                    24/7 Expert Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
