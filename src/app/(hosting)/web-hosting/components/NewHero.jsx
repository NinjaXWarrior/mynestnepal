"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NewHero = () => {
  const [isHovered, setIsHovered] = React.useState({
    card1: false,
    card2: false,
    card3: false,
    card4: false,
  });

  return (
    <section class="bg-[#1818B3] text-[rgb(255,255,255)] relative">
      <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
        <div className="md:container flex flex-row w-full items-center">
          {/* no padding */}
          <div className="xl:flex items-center justify-center hidden relative pe-16 basis-2/5">
            <div className="flex items-center justify-center relative">
              <Image
                src="/images/web-hosting/main.png"
                width={400}
                height={400}
                className="z-[1]"
              />
              <div className="hero-image-shadow absolute"></div>
            </div>

            {/* last right 28 */}
            <div className="bg-white rounded-2xl text-black p-5 absolute right-20 bottom-20 box-glow z-[2]">
              <div className="font-[400] text-[#4D4D4D] text-[14px]">
                Available Only at{" "}
              </div>
              <div className="font-['Yeseva_One'] font-[700] text-[32px] text-[#F58400] mt-1">
                <span className="text-[24px]">Rs.</span> 90/mo
              </div>
              <Link href="#plans" className="mt-4">
                <button className="bg-[#3166C2] w-[144px] h-[38px] rounded-[10px] text-white text-[12px] hover:bg-[#2a487b] transition-all duration-200 ease-in-out">
                  Host website
                </button>
              </Link>
            </div>
            <Image
              src="/images/hero/hi1.png"
              width={85}
              height={85}
              className="absolute top-20 left-0"
            />
            <Image
              src="/images/hero/hi2.png"
              width={75}
              height={75}
              className="absolute top-4 right-20"
            />
          </div>
          <div className="flex flex-col items-start justify-center basis-full xl:basis-3/5">
            <p
              class={
                "uppercase font-[600] tracking-wider lg:text-left z-[1] " +
                poppinsfont
              }
            >
              WEB HOSTING IN NEPAL
            </p>
            <p
              class={
                "w-full mt-3 mb-3 font-[700] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic max-w-[500px] " +
                sourceserifprofont
              }
            >
              Best Web Hosting Company in Nepal.
            </p>
            {/* <div className={"text-[#C6C6C6] grid grid-cols-2 text-[16px]"}>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Get blazing fast performance
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Witness the power of web hosting
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                99.99% uptime guarantee
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                100% support guarantee
              </div>
            </div> */}
            <div
              className={
                "font-[400] text-[16px] max-w-[600px] mt-2 " + poppinsfont
              }
            >
              Experience Unmatched Website Performance and Reliability with Our
              State-of-the-Art Hosting Solutions - Empowering Your Online
              Presence for Success 24/7.
            </div>
            <div className="flex gap-5 mt-8">
              <div>
                <button
                  className={
                    "bg-[#1DFFFF] hover:bg-[#45dbdb] text-[#183290] py-[12px] px-[24px] font-[400] transition-all ease-in-out duration-300 " +
                    poppinsfont
                  }
                >
                  Check Plans
                </button>
              </div>
              <div>
                <button
                  className={
                    "py-[12px] px-[24px] font-[400] flex items-center justify-center border-white border " +
                    poppinsfont
                  }
                >
                  Get a quotation
                  <MoveUpRight className="ms-3" size={18} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 mt-10">
              <div className="flex flex-col p-4 items-center justify-center text-center hero-tile-border">
                <div>
                  <Image
                    src="/images/hero/hero-check.png"
                    height={40}
                    width={40}
                  />
                </div>
                <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                  <span className="text-[20px]">🚀</span> Get blazing fast
                  performance
                </div>
              </div>
              <div className="flex flex-col p-4 items-center justify-center text-center hero-tile-border">
                <div>
                  <Image
                    src="/images/hero/hero-check.png"
                    height={40}
                    width={40}
                  />
                </div>
                <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                  <span className="text-[20px]">⚡</span> Witness the power
                  hosting
                </div>
              </div>
              <div className="flex flex-col p-4 items-center justify-center text-center hero-tile-border">
                <div>
                  <Image
                    src="/images/hero/hero-check.png"
                    height={40}
                    width={40}
                  />
                </div>
                <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                  <span className="text-[20px]">🥇</span> 99% Uptime guarantee
                </div>
              </div>
              <div className="flex flex-col p-4 items-center justify-center text-center hero-tile-border">
                <div>
                  <Image
                    src="/images/hero/hero-check.png"
                    height={40}
                    width={40}
                  />
                </div>
                <div className={"font-[500] text-[15px] mt-4 " + poppinsfont}>
                  <span className="text-[20px]">🧑‍💻</span> 100% Support guarntee
                </div>
              </div>
            </div>
            {/* <div className={"mt-8 font-[600] text-[24px] " + poppinsfont}>
              We Provide -
            </div>
            <div className="mt-4 grid grid-cols-2 w-full md:w-auto md:grid-cols-4">
              <div
                className={
                  "box-glow me-4 md:ms-0 w-auto md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/scalability.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  99.99% Uptime Guarantee
                </div>
              </div>
              <div
                className={
                  "box-glow ms-4 md:ms-0 w-auto md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/cost.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  Incresed Security
                </div>
              </div>
              <div
                className={
                  "box-glow me-4 md:ms-0 w-auto mt-6 md:mt-0 md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/reliability.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  Improved Performance
                </div>
              </div>
              <div
                className={
                  "box-glow ms-4 md:ms-0 w-auto mt-6 md:mt-0 md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/accessibility.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  24x7 Support Guarantee
                </div>
              </div>
            </div> */}
            <Image
              src="/images/hero/i1.png"
              width={20}
              height={20}
              className="absolute right-[50rem] top-8"
            />
            <Image
              src="/images/hero/i2.png"
              width={20}
              height={20}
              className="absolute right-[25rem] top-10"
            />
          </div>
          <Image
            src="/images/hero/i2.png"
            width={20}
            height={20}
            className="absolute hidden md:block top-10"
          />
        </div>
      </div>
    </section>
  );
};

export default NewHero;
