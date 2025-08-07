"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-mail");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="grid grid-cols-1 xl:grid-cols-2">
          <div className="flex flex-col justify-center w-full">
            <p className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}>
              <span className="bg-[#CBE2F8] px-3 py-2 rounded-md  ">
                <span className=" text-[#2E6BC3]">Zoho Mail for Business</span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-2xl " +
                montserratfont
              }
            >
              Effortless Email Handling for{" "}
              <span className="text-[#2E6BC3]">Business Success.</span>
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                dmsansfont
              }
            >
              Fast, secure, and reliable email solutions designed to streamline
              your business communication effortlessly.
            </p>
            <ul
              className={
                "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/zohomail/zmailic1.svg"
                    alt="Email Retention & e-Discovery"
                  />
                  Email Retention & e-Discovery
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/zohomail/zmailic2.svg"
                    alt="Simplified Migration"
                  />
                  Simplified Migration
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/zohomail/zmailic3.svg"
                    alt="Unparalleled Security & Privacy"
                  />
                  Unparalleled Security & Privacy
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/zohomail/zmailic4.svg"
                    alt="Custom Domain Email Address"
                  />
                  Custom Domain Email Address
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                href="#plans"
                aria-label="View available plans"
                className={
                  "bg-[#2E6BC3] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                className="bg-[#2E6BC3] text-white"
                href="#plans"
                aria-label="View available plans"
              >
                Check Plans
              </Button>
              {/* <button
                onClick={() => setIsModalOpen(true)}
                aria-label="Open quotation request form"
                className={
                  "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                  dmsansfont
                }
              >
                Get a quotation
                <span className="">
                  <MoveUpRight aria-hidden="true" size={14} />
                </span>
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Open quotation request form"
                className=""
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#FDF2CC] rounded-lg xl:flex flex-col hidden relative ">
              <div className="px-3 py-3 rounded-full bg-white absolute shadow-xl -top-12 -left-12">
                {" "}
                <Image
                  src="/images/optimized/zohomail/ring.svg"
                  height={75}
                  width={75}
                  alt="ring"
                />
              </div>
              <div className="flex items-start justify-center absolute top-10 w-full h-full ">
                <Image
                  src="/images/optimized/zohomail/text.svg"
                  width={290}
                  height={108}
                  alt="text"
                  className=""
                />
              </div>
              <div className="flex  justify-center absolute items-end w-full h-full ">
                <Image
                  src="/images/optimized/zohomail/herogirl.png"
                  width={265}
                  height={400}
                  alt="hero girl"
                />
              </div>
            </div>
            <div className=" hidden xl:flex  flex-col  gap-4  ">
              <div className="bg-[#FFF6D9] rounded-lg pt-6">
                <div className=" h-full w-full rounded-xl">
                  <div className=" flex justify-center">
                    <Image
                      src="/images/optimized/zohomail/zoho.png"
                      height={275}
                      width={265}
                      alt="hello"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFF6D9] w-full pl-6 rounded-md grid md:grid-cols-2 gap-2 row-span-1 h-full">
                  <div className="lg:max-w-45 py-4 flex flex-col items-start justify-center">
                    <h2
                      className={
                        "font-semibold text-lg leading-6 " + montserratfont
                      }
                    >
                      Book an{" "}
                      <span className="font-bold text-2xl">Appointment</span>
                    </h2>
                    <p
                      className={
                        "text-[15px] text-[#393939] pt-3 pb-2 leading-5 font-medium " +
                        dmsansfont
                      }
                    >
                      Speak with our experts about your goals
                    </p>
                    <div>
                      {" "}
                      {/* <button
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Open modal to check available plans"
                        className={cn(
                          "bg-[#2E6BC3] font-[500] text-[12.5px] tracking-wide leading-3 text-[#FFFFFF] px-5 py-3 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 mt-2",
                          dmsansfont
                        )}
                      >
                        Check Plans
                      </button>{" "} */}
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Open modal to check available plans"
                        className="bg-[#2E6BC3] text-white"
                        size="sm"
                      >
                        Schedule Now
                      </Button>
                    </div>
                  </div>
                  <div className="justify-end items-end hidden xl:flex ">
                    <Image
                      width={190}
                      height={123}
                      src="/images/optimized/zohomail/consu.png"
                      alt="obj"
                      className="bg-blend-normal"
                    />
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

export default Hero;
