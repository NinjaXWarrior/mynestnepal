"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MoveUpRight } from "lucide-react";

import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("amazon-web-services");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="text-[#363636] bg-white relative">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5">
              <h1
                class={
                  "uppercase font-[400] tracking-wider text-[14px] lg:text-left z-[1] " +
                  poppinsfont
                }
              >
               Free Website Migration
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[600px] " +
                  sourceserifprofont
                }
              >
                <span className="text-primaryBlue">Make the Move to Nest</span>{" "}
                Nepal for Top-Notch Hosting!
              </h2>
              <div
                className={
                  "font-[400] text-[16px] leading-6 max-w-[500px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Nest Nepal is here to make your website migration process
                smooth, hassle-free, and, best of all, completely free of
                charge.
              </div>
              <div className="flex gap-5 mt-8 items-center justify-center">
                <div>
                  <Link
                    href="#plans"
                    className={
                      "bg-primaryBlue hover:bg-[#2525ef] hover:border-[#2525ef] rounded-[2px] text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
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
              {/* <div className="grid grid-cols-2 md:grid-cols-4 mt-10">
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="get fast performance"
                    />
                  </div>
                  <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                    <span className="text-[20px]">🚀</span> Get blazing fast
                    performance
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="witness the power hosting"
                    />
                  </div>
                  <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                    <span className="text-[20px]">⚡</span> Witness the power
                    hosting
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="99.99% uptime guarantee"
                    />
                  </div>
                  <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                    <span className="text-[20px]">🥇</span> 99% Uptime guarantee
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="100% support guarantee"
                    />
                  </div>
                  <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                    <span className="text-[20px]">🧑‍💻</span> 100% Support
                    guarntee
                  </div>
                </div>
              </div> */}
            </div>
            <div className="xl:flex items-center justify-center hidden relative">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/migrate/main.png"
                  width={650}
                  height={650}
                  className="z-[1]"
                  alt="Managed AWS Services in Nepal"
                />
              </div>

              {/* <div className="absolute bottom-4 left-12 bg-white p-5 rounded-[4.6px] z-[2] flex flex-col items-center justify-center gap-3 min-w-[140px]">
                <Image src={"/images/aws/h1.png"} width={40} height={85} />
                <div
                  className={
                    "font-[500] text-[12px] text-center " + poppinsfont
                  }
                >
                  99.99 %<br /> Performance
                </div>
              </div> */}
              {/* <div className="absolute bottom-[13px] left-[51px] bg-[#3B82F6] p-5 rounded-[6px] z-[1] flex flex-col items-center justify-center gap-3 min-w-[140px]">
                <Image src={"/images/aws/h1.png"} width={40} height={85} />
                <div
                  className={
                    "font-[500] text-[12px] text-center " + poppinsfont
                  }
                >
                  99.99 %<br /> Performance
                </div>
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
                  <span className="text-[24px]">Rs.</span> 2,499
                  <span className="text-[32px]">/mo</span>
                </div>
                <Link href="#plans" className="mt-6 w-full">
                  <button className="bg-primaryBlue w-full h-[38px] rounded-[10px] text-white text-[12px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out">
                    Host website
                  </button>
                </Link>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
