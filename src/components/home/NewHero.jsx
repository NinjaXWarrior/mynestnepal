"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="bg-[#4465FE] py-3 relative">
        <div className="hidden xl:block absolute bottom-[265px]">
          <Image
            width={88}
            height={35}
            src="/images/optimized/home/arrow.png"
            alt="arrow"
          />
        </div>
        <div className="container grid xl:grid-cols-10">
          <div className="xl:col-span-4 flex flex-col justify-center">
            <div>
              <p className={"mb-5 font-[600] leading-4 text-xs " + poppinsfont}>
                <span className="bg-[#6A85FF] text-white px-3 py-2 leading-4 rounded-md ">
                  Hosting in Nepal
                </span>
              </p>
              <h1
                className={
                  "font-[700] text-white text-2xl sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[120%] lg:max-w-[530px] " +
                  montserratfont
                }
              >
                Soar the Summit of Digital Excellence with Nest Nepal
              </h1>
              <p
                className={
                  "text-[#FEFEFE] leading-6 sm:leading-7 text-sm sm:text-base py-2 lg:max-w-xl " +
                  dmsansfont
                }
              >
                Empowering Nepali businesses with web solutions, domains &
                software services—Nest Nepal is the trusted partner for the
                growth of your online presence, performance, & productivity.
              </p>
              <div className="backdrop-blur-sm rounded-2xl py-3 ">
                <div className="flex sm:items-center sm:justify-between gap-4">
                  <div className="flex sm:gap-4">
                    <div className="flex items-center gap-3 mb-2">
                      <p
                        className={
                          "text-lg line-through text-white/70 leading-6 tracking-wide font-[500] hidden sm:block " +
                          dmsansfont
                        }
                      >
                        Rs. 250/mo
                      </p>
                    </div>
                    <div className="relative flex items-baseline gap-2">
                      <div
                        className={
                          "absolute -top-3 -right-2 bg-[#FF3C3C] font-[700] text-xs px-2 py-1 text-white rounded-full animate-pulse shadow-lg border-2 border-white/20 z-10 " +
                          montserratfont
                        }
                      >
                        70% OFF
                      </div>

                      <p className="text-4xl sm:text-5xl font-bold text-white">
                        Rs 150
                      </p>
                      <div className={"flex flex-col " + dmsansfont}>
                        <span className="text-lg text-white/90">/mo</span>
                        <span className="text-xs text-white/70">
                          (tri-annually)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-col sm:flex-row text-center gap-3 sm:gap-6 font-[600] text-base mt-3 " +
                  dmsansfont
                }
              >
                <Link
                  href="#plans"
                  className="px-6 py-3 font-[600] text-[14.5px] bg-white text-[#2C4FF2] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
                >
                  Check Plans
                </Link>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className=" flex items-center gap-4 px-6 py-3 font-[500] text-[14.5px] justify-center text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out border"
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
              {/* <div className="flex mt-6 sm:mt-12 md:mt-16 lg:mt-20  gap-6 ">
                <div className="flex flex-col gap-2">
                  <Image
                    width={180}
                    height={75}
                    src="/images/optimized/home/newtrustpilot.png"
                    alt="trustpilot"
                  />
                  <p className={"text-white font-[400] " + poppinsfont}>
                    TrustScore <span className="font-[700]">4.9 10,461</span>{" "}
                    reviews
                  </p>
                </div>
                <div className="flex items-center">
                  <div class="h-16 w-[2px] bg-white"></div>
                </div>
                <div className="text-white flex flex-col gap-4 justify-end ">
                  <div
                    className={"text-center flex flex-col gap-2 " + poppinsfont}
                  >
                    {" "}
                    <p className="font-[600] text-xl lg:text-2xl">15,000+</p>
                    <p className="font-[500] text-base">Happy Customers</p>
                  </div>
                </div>
              </div> */}
              <div
                className={
                  "flex items-center text-white mt-6 md:mt-12 divide-x-2 divide-white pt-4 md:pt-8 rounded-md" +
                  dmsansfont
                }
              >
                <div className={"text-center pe-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">15k+</p>
                  <span className="text-xs md:text-sm">Clients Served</span>
                </div>
                <div className={"text-center px-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">10k+</p>
                  <span className="text-xs md:text-sm">Websites Hosted</span>
                </div>
                <div className={"text-center ps-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">24/7</p>
                  <span className="text-xs md:text-sm">Expert Support</span>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-6">
            <div className="xl:flex hidden items-center h-full w-full">
              <Image
                width={2000}
                height={2000}
                src="/images/optimized/home/newwhero.png"
                alt="hero girl"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="my-4">
          <div>
            <div className="container pb-6 ">
              <div className="flex flex-col gap-8 lg:gap-0 lg:flex-row flex-nowrap items-center justify-center md:divide-x-4 md:divide-white lg:px-4">
                <div
                  className={`w-auto sm:pe-8 text-white ${poppinsfont} text-[18px]`}
                >
                  Trusted by the Best Clientele List
                </div>
                <div className="md:ps-8 md:max-w-[85%] w-full">
                  {/* <div className="flex overflow-hidden w-full group">
                  <Link href={"/about/?side=clients"}>
                    <div className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll">
                      {trustedLogos.map((logo) => (
                        <div
                          className={`max-h-[${logo.height}px}] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max`}
                          key={logo.title}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            height={logo.height}
                            width={logo.height}
                            title={logo.title}
                          />
                        </div>
                      ))}
                    </div>
                  </Link>
                  <Link href={"/about/?side=clients"}>
                    <div className="flex animate-loop-scroll items-center justify-center group-hover:pause-loop-scroll">
                      {trustedLogos.map((logo) => (
                        <div
                          className={`max-h-[${logo.height}px}] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out min-w-max`}
                          key={logo.title}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            height={logo.height}
                            width={logo.height}
                            title={logo.title}
                          />
                        </div>
                      ))}
                    </div>
                  </Link>
                </div> */}
                  <div className="flex items-center justify-around gap-8 w-full flex-shrink-[2] content-stretch flex-wrap xl:flex-nowrap">
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl1.png"
                        alt="Code Himalaya logo"
                        height={175}
                        width={175}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl16.png"
                        alt="Code Himalaya logo"
                        height={100}
                        width={100}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl33.png"
                        alt="Code Himalaya logo"
                        height={70}
                        width={70}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/newwhitel34.png"
                        alt="Code Himalaya logo"
                        height={130}
                        width={130}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl4.png"
                        alt="Code Himalaya logo"
                        height={130}
                        width={130}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl12.png"
                        alt="Code Himalaya logo"
                        height={130}
                        width={130}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl35.png"
                        alt="Code Himalaya logo"
                        height={130}
                        width={130}
                      />
                    </div>
                    <div className="">
                      <Image
                        src="/images/trusted/whitetl2.png"
                        alt="Code Himalaya logo"
                        height={130}
                        width={130}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
