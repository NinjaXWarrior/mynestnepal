"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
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
    <section class="bg-[#3166C2] text-[rgb(255,255,255)] bg-gradient-to-r from-[#2441A4] to-[#2441A4] relative">
      <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
        <div className="md:container flex flex-row w-full items-center">
          {/* no padding */}
          <div className="xl:flex items-center justify-center hidden relative pe-16 basis-2/5">
            <Image
              src="/images/web-hosting/main.png"
              width={400}
              height={400}
            />
            {/* last right 28 */}
            <div className="bg-white rounded-2xl text-black p-5 absolute right-20 bottom-20 box-glow">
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
          </div>
          <div className="flex flex-col items-start justify-center basis-full xl:basis-3/5">
            <p
              class={
                "uppercase font-bold tracking-wider lg:text-left " + poppinsfont
              }
            >
              WEB HOSTING IN NEPAL
            </p>
            <p
              class={
                "w-full mt-3 mb-3 font-[700] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic " +
                sourceserifprofont
              }
            >
              Best Web Hosting Company in Nepal
            </p>
            <div className={"text-[#C6C6C6] grid grid-cols-2 text-[16px]"}>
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
            </div>
            <div className={"mt-8 font-[600] text-[24px] " + poppinsfont}>
              We Provide -
            </div>
            {/* <AnimatePresence>
              <div className="mt-0 md:mt-4 flex flex-row flex-wrap md:flex-nowrap w-full transition-all duration-100 ease-in-out">
                <div
                  className={
                    "mt-6 md:mt-0 transition-all duration-400 ease-in-out basis-1/2 md:basis-1/4 hover:basis-1/2 group " +
                    poppinsfont
                  }
                >
                  <div
                    onMouseEnter={() =>
                      setIsHovered({ ...isHovered, card1: true })
                    }
                    onMouseLeave={() =>
                      setIsHovered({ ...isHovered, card1: false })
                    }
                    className={
                      "overflow-hidden me-5 box-glow h-[120px] w-auto rounded-[20px] bg-white hover:bg-[#000573] hover:text-white text-[#3166C2] font-[500] flex items-center justify-center " +
                      poppinsfont
                    }
                  >
                    <div className="flex flex-col hover:flex-row items-center justify-center ">
                      <div>
                        <Image
                          src="/images/cloud-hosting/scalability.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="group-hover:hidden text-center text-[14px] leading-5">
                          Reduced Latency
                        </div>
                        {isHovered.card1 && (
                          <motion.div
                            initial={{ x: "100vw", scale: 0 }}
                            animate={{ x: 0, scale: 1 }}
                            transition={{
                              duration: 0.5,
                              origin: 1,
                              type: "ease-in",
                            }}
                          >
                            <div className="text-[14px] leading-5">
                              Reduced Latency
                            </div>
                            <div
                              className={
                                "flex text-[14px] text-[#BFBFBF] font-[400] " +
                                poppinsfont
                              }
                            >
                              Easily adjust to changing business needs.
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
                <div
                  className={
                    "mt-6 md:mt-0 transition-all duration-400 ease-in-out basis-1/2 md:basis-1/4 hover:basis-1/2 group " +
                    poppinsfont
                  }
                >
                  <div
                    className={
                      "overflow-hidden me-5 box-glow h-[120px] w-auto rounded-[20px] bg-white hover:bg-[#000573] hover:text-white text-[#3166C2] font-[500] flex flex-col hover:flex-row items-center justify-center " +
                      poppinsfont
                    }
                  >
                    <div className="group-hover:hidden flex flex-col items-center justify-center transition-all duration-1000 ease-in-out">
                      <div>
                        <Image
                          src="/images/cloud-hosting/cost.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Performance
                        </div>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0 }}
                      className="group-hover:flex group-hover:items-center group-hover:justify-center hidden transition-all duration-1000 ease-in-out"
                    >
                      <div>
                        <Image
                          src="/images/cloud-hosting/cost.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Performance
                        </div>
                        <span
                          className={
                            "transition-all duration-1000 ease-in-out hidden group-hover:flex text-[14px] text-[#BFBFBF] font-[400] " +
                            poppinsfont
                          }
                        >
                          2X faster with NVME-SSD.
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
                <div
                  className={
                    "mt-6 md:mt-0 transition-all duration-400 ease-in-out basis-1/2 md:basis-1/4 hover:basis-1/2 group " +
                    poppinsfont
                  }
                >
                  <div
                    className={
                      "overflow-hidden me-5 box-glow h-[120px] w-auto rounded-[20px] bg-white hover:bg-[#000573] hover:text-white text-[#3166C2] font-[500] flex flex-col hover:flex-row items-center justify-center " +
                      poppinsfont
                    }
                  >
                    <div className="group-hover:hidden flex flex-col items-center justify-center transition-all duration-1000 ease-in-out">
                      <div>
                        <Image
                          src="/images/cloud-hosting/reliability.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Limitless
                        </div>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0 }}
                      className="group-hover:flex group-hover:items-center group-hover:justify-center hidden transition-all duration-1000 ease-in-out"
                    >
                      <div>
                        <Image
                          src="/images/cloud-hosting/reliability.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Limitless
                        </div>
                        <span
                          className={
                            "transition-all duration-1000 ease-in-out hidden group-hover:flex text-[14px] text-[#BFBFBF] font-[400] " +
                            poppinsfont
                          }
                        >
                          Unlimited performance with superior perfoemance
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
                <div
                  className={
                    "mt-6 md:mt-0 transition-all duration-400 ease-in-out basis-1/2 md:basis-1/4 hover:basis-1/2 group " +
                    poppinsfont
                  }
                >
                  <div
                    className={
                      "overflow-hidden me-5 box-glow h-[120px] w-auto rounded-[20px] bg-white hover:bg-[#000573] hover:text-white text-[#3166C2] font-[500] flex flex-col hover:flex-row items-center justify-center " +
                      poppinsfont
                    }
                  >
                    <div className="group-hover:hidden flex flex-col items-center justify-center transition-all duration-1000 ease-in-out">
                      <div>
                        <Image
                          src="/images/cloud-hosting/accessibility.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Support
                        </div>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0 }}
                      className="group-hover:flex group-hover:items-center group-hover:justify-center hidden transition-all duration-1000 ease-in-out"
                    >
                      <div>
                        <Image
                          src="/images/cloud-hosting/accessibility.png"
                          width={70}
                          height={70}
                          className="px-3 pb-3 group-hover:pb-0 group-hover:px-2 group-hover:ms-4 group-hover:me-3"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start group-hover:p-5">
                        <div className="text-center text-[14px] leading-5">
                          Support
                        </div>
                        <span
                          className={
                            "transition-all duration-1000 ease-in-out hidden group-hover:flex text-[14px] text-[#BFBFBF] font-[400] " +
                            poppinsfont
                          }
                        >
                          Industry experienced Admins and support staff
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </AnimatePresence> */}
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
