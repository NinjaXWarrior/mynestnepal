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
      <section class="text-[#363636] bg-gradient-to-t from-[#fafdff] from-[5%] via-[#F1F8FF] via-50% to-[45%] to-[#F1F8FF] relative">
        <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
          <div className="md:container flex flex-row w-full items-center">
            <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5">
              <h1
                class={
                  "uppercase font-[400] tracking-wider text-[14px] lg:text-left z-[1] " +
                  poppinsfont
                }
              >
                Managed AWs Services IN NEPAL
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[600px] " +
                  sourceserifprofont
                }
              >
                Elevate Your <span className="text-[#F68536]">Business</span>{" "}
                with Expert{" "}
                <span className="text-[#F68536]">AWS Solutions.</span>
              </h2>
              <div
                className={
                  "font-[400] text-[16px] leading-6 max-w-[500px] mt-2 text-[#393939] " +
                  poppinsfont
                }
              >
                Tailored AWS solutions for unparalleled performance, security,
                and scalability—your roadmap to digital transformation success.
              </div>
              <div className="flex gap-5 mt-8 items-center justify-center">
                <div>
                  <Link
                    href="#plans"
                    className={
                      "bg-[#F68536] hover:bg-[#ffa05c] rounded-[2px] text-white border border-[#F68536] md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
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
              <div className="grid grid-cols-2 md:grid-cols-4 mt-10">
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for easy website scaling"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/gcc/hfi4.png"
                      width={15}
                      height={15}
                      alt=" easy website scaling"
                    />
                    Easy Website Scaling
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for easy website scaling"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/gcc/hfi1.png"
                      width={20}
                      height={20}
                      alt="effortless website operations"
                    />{" "}
                    Effortless Website Operations
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for easy website scaling"
                    />
                  </div>
                  <div
                    className={
                      "font-[500] text-[15px] mt-4 flex items-center justify-start w-full gap-2 " +
                      poppinsfont
                    }
                  >
                    <Image
                      src="/images/aws/hfi3.png"
                      width={20}
                      height={20}
                      alt="flexible storage "
                    />{" "}
                    Flexible Storage for Growth
                  </div>
                </div>
                <div className="flex flex-col p-4 items-start justify-center hero-tile-border-dark">
                  <div>
                    <Image
                      src="/images/hero/hero-check-dark.png"
                      height={40}
                      width={40}
                      alt="checkmark for easy website scaling"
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
                      alt="fast content delivery"
                    />{" "}
                    Blazing Fast Content Delivery
                  </div>
                </div>
              </div>
            </div>
            <div className="xl:flex items-center justify-center hidden relative">
              <div className="flex items-center justify-center relative">
                <Image
                  src="/images/aws/main.png"
                  width={550}
                  height={550}
                  className="z-[1]"
                  alt="Managed AWS Services in Nepal"
                />
              </div>

              <div className="absolute bottom-4 right-12 bg-white p-5 rounded-[4.6px] z-[2] flex flex-col items-center justify-center gap-3 min-w-[140px]">
                <Image
                  src={"/images/aws/h1.png"}
                  width={40}
                  height={85}
                  alt="performance"
                />
                <div
                  className={
                    "font-[500] text-[12px] text-center " + poppinsfont
                  }
                >
                  99.99 %<br /> Performance
                </div>
              </div>
              <div className="absolute bottom-[13px] right-[51px] bg-[#3B82F6] p-5 rounded-[6px] z-[1] flex flex-col items-center justify-center gap-3 min-w-[140px]">
                <Image
                  src={"/images/aws/h1.png"}
                  width={40}
                  height={85}
                  alt="performance"
                />
                <div
                  className={
                    "font-[500] text-[12px] text-center " + poppinsfont
                  }
                >
                  99.99 %<br /> Performance
                </div>
              </div>
              {/* <div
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
