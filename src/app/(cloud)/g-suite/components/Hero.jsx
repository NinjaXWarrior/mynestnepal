"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import Modal from "@/components/reusables/Modal";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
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
            <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5">
              <h1
                class={
                  "uppercase font-[400] tracking-wider lg:text-left z-[1] text-[#808080] text-[14px] " +
                  poppinsfont
                }
              >
                GOOGLE WORKSPACE IN NEPAL
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[500px] text-[#363636] flex flex-col items-start justify-center " +
                  sourceserifprofont
                }
              >
                Boost Productivity With
                <div className="flex items-center justify-center">
                  our
                  <Image
                    src="/images/gsuite/glogo.webp"
                    alt="Google workspace in nepal"
                    width={125}
                    height={50}
                    className="mx-5"
                  />
                  <div>Workspace.</div>
                </div>
              </h2>

              <div
                className={
                  "font-[400] text-[16px] max-w-[600px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Enhance Workflow Efficiency: Google Workspace Hosting Solutions
                for Seamless Collaboration and Productivity Boost in Every
                Business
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
                      alt="Seamless Collaboration"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-start justify-start gap-2 " +
                      poppinsfont
                    }
                  >
                    {/* <span className="text-[20px]">🚀</span> */}
                    <Image
                      src="/images/gsuite/hi1.png"
                      height={20}
                      width={20}
                      alt="Seamless Collaboration"
                    />
                    Seamless Collaboration
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="User-friendly Management"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-start justify-start gap-2 " +
                      poppinsfont
                    }
                  >
                    {/* <span className="text-[20px]">⚡</span>  */}
                    <Image
                      src="/images/gsuite/hi2.png"
                      height={20}
                      width={20}
                      alt="User-friendly Management"
                    />
                    User-Friendly Management
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="Enhanced Data Protection"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-start justify-start gap-2 " +
                      poppinsfont
                    }
                  >
                    {/* <span className="text-[20px]">🥇</span> */}
                    <Image
                      src="/images/gsuite/hi3.png"
                      height={20}
                      width={20}
                      alt="Enhanced Data Protection"
                    />
                    Enhanced Data Protection
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="24/7 Expert Support"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-start justify-start gap-2 " +
                      poppinsfont
                    }
                  >
                    {/* <span className="text-[20px]">🧑‍💻</span> */}
                    <Image
                      src="/images/gsuite/hi4.png"
                      height={20}
                      width={20}
                      alt="24/7 Expert Support"
                    />
                    24/7 Expert Support
                  </div>
                </div>
              </div>
            </div>
            <div className="xl:flex items-center justify-center hidden relative basis-2/5">
              <div className="relative">
                <Image
                  src="/images/gsuite/main.png"
                  alt="gsuite provider in nepal"
                  width={1325}
                  height={1325}
                  className="relative z-[1]"
                />
                <div className="hero-image-shadow-secondary right-0 left-0 top-0 bottom-0 m-auto z-[0] absolute"></div>
              </div>
              <div className="bg-white rounded-2xl text-black p-5 absolute -right-2 -bottom-6 box-glow flex flex-col z-[2] shadow-xl min-w-[175px]">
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
                  <span className="text-[24px]">Rs.</span>420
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
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
