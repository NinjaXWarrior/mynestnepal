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
                <span className="text-primaryBlue">Grow</span> your{" "}
                <span className="text-primaryBlue">Business</span> with Nest
                Nepal.
              </h1>

              <div
                className={
                  "font-[400] text-[16px] max-w-[600px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Enhance Workflow Efficiency: Google Workspace Hosting Solutions
                for Seamless Collaboration and Productivity Boost in Every
                Business.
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
                    Check Plans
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
                    src="/images/trusted/2.png"
                    alt="Nagarik Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/3.png"
                    alt="IMS Group Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/7.png"
                    alt="Rajdhani Logo"
                    height={120}
                    width={120}
                  />
                  <Image
                    src="/images/trusted/4.png"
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
                  src="/images/business/main.png"
                  width={450}
                  height={450}
                  className="relative z-[1]"
                  alt="Business Hosting in Nepal"
                />
              </div>
              <div
                className="bg-white rounded-2xl text-black p-5 absolute -left-16 top-16 box-glow flex flex-col items-center justify-center z-[2]"
                style={{
                  boxShadow:
                    "0px 12.587090492248535px 58.35832977294922px 0px rgba(19, 19, 19, 0.05)",
                }}
              >
                <Image
                  src={"/images/business/i1.png"}
                  alt="Increase Productivity"
                  width={62}
                  height={62}
                />
                <div
                  className={
                    "font-[500] text-center max-w-[100px] mt-3 leading-[18px] " +
                    interfont
                  }
                >
                  Increase Productivity
                </div>
              </div>
              <div
                className="bg-white rounded-2xl text-black p-5 absolute -right-6 bottom-12 box-glow flex flex-col z-[2]"
                style={{
                  boxShadow:
                    "0px 12.587090492248535px 58.35832977294922px 0px rgba(19, 19, 19, 0.05)",
                }}
              >
                <div className="flex flex-col items-start justify-start">
                  <div className="flex items-center justify-center gap-2">
                    <div className="bg-[#a2a2f7] w-[30px] h-[30px] rounded-[6px] flex items-center justify-center">
                      <Image
                        src={"/images/business/trend.png"}
                        width={20}
                        height={20}
                        alt="Website Traffic"
                      />
                    </div>
                    <div
                      className={
                        "font-[500] text-[13px] max-w-[50px] leading-[15px] " +
                        interfont
                      }
                    >
                      Website Traffic
                    </div>
                  </div>
                  <div className="mt-6 relative">
                    <div
                      className={
                        "text-[#03A500] font-[500] text-[13px] absolute top-0 left-0 " +
                        interfont
                      }
                    >
                      +7.5K
                    </div>
                    <Image
                      src={"/images/business/graph.png"}
                      width={100}
                      height={72}
                      alt="business growth"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-image-shadow-business right-32 top-0 bottom-0 m-auto z-[0] absolute"></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
