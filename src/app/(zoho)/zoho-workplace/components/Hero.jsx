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
  const [activeTab, setActiveTab] = React.useState("zoho");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="bg-[#F3F3F3] text-[rgb(255,255,255)] relative">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="xl:flex items-center justify-center hidden relative pe-16 basis-2/5">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/zoho/main.png"
                  alt="Zoho mail"
                  width={425}
                  height={425}
                  className="z-[1]"
                />
              </div>

              <div className="bg-white rounded-2xl text-black p-5 absolute right-10 bottom-6 box-glow flex flex-col z-[2] shadow-xl min-w-[175px]">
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
                  <span className="text-[24px]">Rs.</span>449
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
                  Rs.799
                </s>
                <div className="w-full" onClick={() => setIsModalOpen(true)}>
                  <button className="bg-primaryBlue w-full h-[38px] rounded-[10px] text-white text-[12px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out">
                    Get a Quote
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center basis-full xl:basis-3/5">
              <h1
                class={
                  "uppercase font-[600] tracking-wider lg:text-left z-[1] text-[#808080] " +
                  poppinsfont
                }
              >
                ZOHO Workplace in nepal 
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[500px] text-[#363636] " +
                  sourceserifprofont
                }
              >
                Efficiency & Collaboration With{" "}
                <span className="text-primaryBlue">Zoho Workplace.</span>
              </h2>
              <div
                className={
                  "font-[400] text-[16px] max-w-[600px] mt-2 text-[#2C2C2C] " +
                  poppinsfont
                }
              >
                Optimized hosting solutions ensuring fast, secure, and scalable
                ecommerce platforms for your online business success and growth.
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
                      alt="checkmark for email platform"

                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/zoho/hfi1.png"
                      width={20}
                      height={20}
                      alt="email platform"
                    />
                    Integrated Email Platform
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for video conferencing tool"

                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/zoho/hfi2.png"
                      width={20}
                      height={20}
                      alt="video conferencing"
                    />{" "}
                    Video Conferencing Tool
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for document editing"

                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/zoho/hfi3.png"
                      width={20}
                      height={20}
                      alt="document editing"
                    />{" "}
                    Collaborative Document Editing
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for file storage"

                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/zoho/hfi4.png"
                      width={20}
                      height={20}
                      alt="file storage"
                    />{" "}
                    Secure File Storage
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
