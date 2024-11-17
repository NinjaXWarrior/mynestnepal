"use client";

import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MoveUpRight } from "lucide-react";
import Modal from "@/components/reusables/Modal";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("int-vps");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="text-[#363636] bg-gradient-to-r from-[#F1F8FF] to-[#F1F8FF] relative">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5">
              <h1
                class={
                  "uppercase font-[400] tracking-wider text-[14px] lg:text-left z-[1] " +
                  poppinsfont
                }
              >
                BEST INTERNATIONAL VPS HOSTING
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[575px] " +
                  sourceserifprofont
                }
              >
                Digital Growth with Superior
                <span className="text-primaryBlue"> Hosting</span> Solutions
              </h2>
              <div
                className={
                  "font-[400] text-[16px] leading-6 max-w-[500px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Experience unmatched performance, scalability, and security on
                your journey to digital excellence with International VPS,
                setting the stage for your online success and growth.
              </div>
              <div className="flex gap-5 mt-8 items-center justify-center">
                <div>
                  <Link
                    href="#plans"
                    className={
                      "bg-primaryBlue hover:bg-secondaryBlue rounded-[2px] text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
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
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:border-[#3B3B3B] border border-transparent transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 mt-10">
                <div className="relative flex flex-col px-4 py-20 items-start justify-center hero-tile-border-dark">
                  <div className="absolute top-16 -left-[30%] bg-gradient-to-l from-[#00000080] to-[#00000000] w-[130%] h-[2px] "></div>
                  <div className="absolute bottom-16 -left-[30%] bg-gradient-to-l from-[#00000080] to-[#00000000] w-[130%] h-[2px] "></div>
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for fast performance"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/web-hosting/hfi1.png"
                      width={15}
                      height={15}
                      alt="fast performance"
                    />
                    Get Blazing Fast Performance
                  </div>
                </div>
                <div className="relative flex flex-col px-4 py-20  items-start justify-center hero-tile-border-dark">
                  <div className="absolute top-16 left-0 w-[130%] md:w-full bg-gradient-to-r from-[#00000080] to-[#00000000] md:from-[#00000080] md:to-[#00000080] h-[2px] "></div>
                  <div className="absolute bottom-16 w-[130%] md:w-full left-0  bg-gradient-to-r from-[#00000080] to-[#00000000] md:from-[#00000080] md:to-[#00000080] h-[2px] "></div>
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for power of hosting "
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
                      alt="power of hosting"
                    />{" "}
                    Witness the power of Hosting
                  </div>
                </div>
                <div className="relative flex flex-col px-4 py-20 items-start justify-center hero-tile-border-dark">
                  <div className="absolute top-16 -left-[30%] md:left-0 bg-gradient-to-l from-[#00000080] to-[#00000000] md:from-[#00000080] md:to-[#00000080] w-[130%] md:w-full h-[2px] "></div>
                  <div className="absolute bottom-16 -left-[30%] md:left-0 bg-gradient-to-l from-[#00000080] to-[#00000000] md:from-[#00000080] md:to-[#00000080] w-[130%] md:w-full h-[2px] "></div>
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for uptime guarantee"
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
                      alt="uptime guarantee"
                    />{" "}
                    99% Uptime Guarantee
                  </div>
                </div>
                <div className="relative flex flex-col px-4 py-20 items-start justify-center hero-tile-border-dark">
                  <div className="absolute top-16 left-0 bg-gradient-to-r from-[#00000080] to-[#00000000] w-[130%] h-[2px] "></div>
                  <div className="absolute bottom-16 left-0 bg-gradient-to-r from-[#00000080] to-[#00000000] w-[130%] h-[2px] "></div>
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for expert support"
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
            <div className="xl:flex items-center justify-center hidden relative">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/vps/main.png"
                  width={550}
                  height={550}
                  className="z-[1]"
                  alt="VPS hosting in Nepal"
                />
              </div>

              <div
                className="bg-white rounded-2xl text-black p-5 absolute right-10 bottom-10 box-glow z-[2] flex flex-col items-start justify-center"
                style={{ boxShadow: "-6px 3px 14px 0px #4AB5F71A" }}
              >
                <div
                  className={
                    "font-[400] text-[#4D4D4D] text-[14px] " + poppinsfont
                  }
                >
                  Available Only at
                </div>
                <div className="font-['Yeseva_One'] font-[700] text-[24px] text-primaryOrange mt-1 leading-8">
                  <span className="text-[24px]">Rs.</span> 1199
                  <span className="text-[32px]">/mo</span>
                </div>
                <Link href="#plans" className="mt-6 w-full">
                  <button className="bg-primaryBlue w-full h-[38px] rounded-[10px] text-white text-[12px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out">
                    Host website
                  </button>
                </Link>
              </div>
              {/* <Image
              src="/images/hero/hi1.png"
              width={85}
              height={85}
              className="absolute top-20 left-0 z-[2]"
            />
            <Image
              src="/images/hero/hi2.png"
              width={75}
              height={75}
              className="absolute top-4 right-20 z-[2]"
            /> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
