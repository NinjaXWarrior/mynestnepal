"use client";

import { interfont } from "@/components/font/inter";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("cloud-hosting");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section class="bg-gradient-to-r from-[#F1F8FF] to-[#F1F8FF] text-[#363636] relative">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="xl:flex items-center justify-center hidden relative basis-2/5">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/cloud-hosting/main.png"
                  width={550}
                  height={550}
                  className="z-[1]"
                />
              </div>
              <div
                className="bg-white rounded-2xl text-black p-5 absolute right-0 bottom-12 box-glow z-[2] flex flex-col items-start justify-center"
                style={{ boxShadow: "-6px 3px 14px 0px #4AB5F71A" }}
              >
                <div className="font-[400] text-[#4D4D4D] text-[14px]">
                  Available Only at
                </div>
                <div className="font-['Yeseva_One'] font-[700] text-[24px] text-primaryOrange mt-1 leading-8">
                  <span className="text-[24px]">Rs.</span> 150
                  <span className="text-[32px]">/mo</span>
                </div>
                <Link href="#plans" className="mt-6 w-full">
                  <button className="bg-primaryBlue w-[144px] h-[38px] rounded-[10px] text-white text-[12px] hover:bg-secondaryBlue transition-all duration-200 ease-in-out">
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
            <div className="flex flex-col items-start justify-center basis-full md:ps-16 xl:basis-3/5">
              <p
                class={
                  "uppercase font-[400] tracking-wider lg:text-left z-[1] text-[14px] " +
                  poppinsfont
                }
              >
                Managed cloud HOSTING IN NEPAL
              </p>
              <p
                class={
                  "w-full mt-3 mb-3 font-[900] md:text-[40px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[500px] " +
                  sourceserifprofont
                }
              >
                Unleash the <span className="text-primaryBlue">power</span> of{" "}
                <span className="text-primaryBlue">Cloud</span> hosting.
              </p>
              <div
                className={
                  "font-[400] text-[16px] leading-6 max-w-[550px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Effortless Scalability for Growing Enterprises: Seamlessly
                Expand Your Resources on Demand, Ensuring Unmatched Performance
                and Flexibility.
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
                      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
                      setIsModalOpen(true);
                    }}
                    className={
                      "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center hover:text-secondaryBlue transition-all duration-300 ease-in-out " +
                      poppinsfont
                    }
                  >
                    Get a quotation
                    <MoveUpRight className="ms-3" size={18} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 mt-10">
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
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
                    />
                  </div>
                  <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                    <span className="text-[20px]">🧑‍💻</span> 100% Support
                    guarntee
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
