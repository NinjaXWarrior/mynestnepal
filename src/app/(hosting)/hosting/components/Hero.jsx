"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import Modal from "@/components/reusables/Modal";
import { interfont } from "@/components/font/inter";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("gsuite");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="bg-[#F3F3F3] text-[rgb(255,255,255)] bg-gradient-to-r from-[#F3F3F3] to-[#F3F3F3] relative overflow-hidden">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5 z-[1]">
              <h1
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[500px] text-[#363636] " +
                  sourceserifprofont
                }
              >
                <span className="text-primaryBlue">Best Web Hosting </span>
                Company in Nepal.
              </h1>

              <div
                className={
                  "font-[400] text-[16px] max-w-[600px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Nest Nepal has been the best web hosting company in Nepal for
                Developers & Webmasters.We at Nest Nepal provide hosting
                solutions from Shared Hosting to VPS & Dedicated Servers.
              </div>
              <div className="flex gap-5 mt-8 items-center justify-center">
                <div>
                  <Link
                    href="#plans"
                    className={
                      "bg-primaryBlue hover:bg-secondaryBlue text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
                      poppinsfont
                    }
                  >
                    Get Started
                  </Link>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className={
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:text-black transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
              <div className="mt-10">
                <div
                  className={
                    "font-[400] text-[18px] text-[#393939] " + poppinsfont
                  }
                >
                  Trusted By:
                </div>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-8 mt-4">
                  <Image
                    src="/images/trusted/tl2.png"
                    alt="Nagarik Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/tl12.png"
                    alt="IMS Group Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/tl5.png"
                    alt="Rajdhani Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/tl4.png"
                    alt="DHI Happier Home Logo"
                    height={120}
                    width={120}
                  />
                </div>
              </div>
            </div>
            <div className="xl:flex items-center justify-center hidden relative basis-2/5 z-[1] xl:me-16">
              <div className="relative">
                <Image
                  src="/images/hosting/main.png"
                  width={450}
                  height={450}
                  className="relative z-[1]"
                  alt="Business Hosting in Nepal"
                />
              </div>
              <div
                className="bg-white rounded-2xl text-black px-2 py-4 absolute -right-20 bottom-12 box-glow flex flex-col z-[2]"
                style={{
                  boxShadow:
                    "0px 12.587090492248535px 58.35832977294922px 0px rgba(19, 19, 19, 0.05)",
                }}
              >
                <div className="flex flex-col items-center justify-center">
                  <div>
                    <Image
                      src="/images/hosting/hi1.png"
                      width={60}
                      height={60}
                      alt="Nepal Web Hosting Company"
                    />
                  </div>
                  <div
                    className={
                      "font-[900] text-[15px] text-[#242424] mt-4 max-w-[150px] text-center " + interfont
                    }
                  >
                    5000+ <span className="font-[500]">Trusted Customers</span>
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
