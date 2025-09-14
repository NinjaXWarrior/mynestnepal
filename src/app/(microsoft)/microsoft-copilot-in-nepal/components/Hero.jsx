"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import React from "react";
import "./Hero.css";
import Button from "@/components/reusables/Button";
const Hero = () => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [activeTab, setActiveTab] = React.useState("copilot");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container py-12">
        <div className="grid xl:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div>
              <p
                className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}
              >
                <span className="bg-[linear-gradient(85.78deg,rgba(194,80,99,0.3)_4.87%,rgba(211,114,246,0.3)_25.16%,rgba(35,66,212,0.3)_96.68%)]  px-3 py-2 rounded-md">
                  <span className="copilot-text-gradient">Copilot</span>
                </span>
              </p>
              {/* font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] */}
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] md:leading-[50px] lg:max-w-xl " +
                  montserratfont
                }
              >
                <span className="text-gradient">Microsoft Copilot</span>{" "}
                Solutions in Nepal - Smarter Coding with AI
              </h1>
              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Unlock your coding potential with Copilot: multi-platform tools,
                integrated Git, advanced debugging, and extensive extensions for
                faster app development.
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
                      src="/images/optimized/copilot/icon1.svg"
                      alt="Real-time Assistance"
                    />
                    Real-time Assistance
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/copilot/icon3.svg"
                      alt="Intelligent Debugging"
                    />
                    Intelligent Debugging
                  </li>
                </div>
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/copilot/icon2.svg"
                      alt="Automated Documentation"
                    />
                    Automated Documentation
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/copilot/icon4.svg"
                      alt="IDE Integration"
                    />
                    IDE Integration
                  </li>
                </div>
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  className={
                    "bg-[linear-gradient(106.05deg,#FFADC5_-13.65%,#8483F1_11.72%,#1638D5_60.74%)] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                  aria-label="View available pricing plans"
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  className="bg-[linear-gradient(106.05deg,#FFADC5_-13.65%,#8483F1_11.72%,#1638D5_60.74%)] text-white"
                  aria-label="View available pricing plans"
                >
                  Check Plans
                </Button>
                {/* <button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Open quotation request form"
                  aria-haspopup="dialog"
                  aria-expanded={isModalOpen ? "true" : "false"}
                >
                  Get a quotation
                  <span aria-hidden="true" className="">
                    <MoveUpRight size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  variant="outline"
                  className=""
                  aria-label="Open quotation request form"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="xl:flex hidden items-center justify-center h-full w-full relative">
            <Image
              width={2000}
              height={2000}
              src="/images/optimized/copilot/copilothero.png"
              alt="hero girl"
              className="object-contain"
            />
            <div
              className="absolute bottom-[-60px] -left-[40px] h-0 w-0 lg:min-h-[400px] lg:min-w-[400px] z-[-1] hidden xl:block bg-[radial-gradient(circle,_rgba(66,_133,_244,_0.3)_0%,_rgba(255,_255,_255,_0.3)_70%,_rgba(87,_150,_224,_0.3)_100%)] rounded-full"
              // style={{
              //   background:
              //     " radial-gradient(circle, rgba(66, 133, 244, 0.5) 0%, rgba(255, 255, 255, 1) 70%,  rgba(87, 150, 224, 1) 100%)",
              //   borderRadius: "50%",
              // }}
            ></div>
            <div
              className="absolute top-[-50px] right-[-20px] h-0 w-0 lg:min-h-[500px] lg:min-w-[500px] z-[-1] hidden xl:block bg-[radial-gradient(circle,_rgba(99,_73,_229,_0.4)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"
              // style={{
              //   background:
              //     " radial-gradient(circle, rgba(99, 73, 229, 0.5) 0%, rgba(255, 255, 255, 1) 70%, rgba(255, 255, 255, 0.5) 100%)",
              //   borderRadius: "50%",
              // }}
            ></div>
            <div
              className="absolute top-[-50px] left-[90px] h-0 w-0 lg:min-h-[450px] lg:min-w-[450px] z-[-1] hidden xl:block bg-[radial-gradient(circle,_rgba(99,_73,_229,_0.3)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(99,_73,_229,_0.2)_100%)] rounded-full"
              // style={{
              //   background:
              //     " radial-gradient(circle, rgba(99, 73, 229, 0.5) 0%, rgba(255, 255, 255, 0.5) 70%,  rgba(99, 73, 229, 0.2) 100%)",
              //   borderRadius: "50%",
              // }}
            ></div>

            <div className="absolute -bottom-6 right-36 bg-white/70 backdrop-blur-lg rounded-xl p-4 hidden xl:flex items-center justify-center gap-6 shadow-lg z-[1]">
              <div className="flex-shrink-0">
                <Image
                  width={111}
                  height={111}
                  src="/images/optimized/copilot/book.png"
                  alt="phone"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <h2
                  className={
                    " font-[700] text-base leading-6 text-[#6378FF] tracking-wide " +
                    montserratfont
                  }
                >
                  Book Appointment
                </h2>
                <p
                  className={
                    " font-[500] text-xs leading-5 text-[#8597E9] max-w-[150px] " +
                    dmsansfont
                  }
                >
                  Speak with our experts about your goals
                </p>
                {/* <div className="mt-1.5">
                  <button
                    onClick={() => {
                      setIsModalOpen(true);
                    }}
                    className={
                      "bg-[#3544FB] font-[500] text-[13px] leading-3 text-[#FFFFFF] px-4 py-2.5 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300" +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </button>
                </div> */}
                <div>
                  {" "}
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "bg-[#3544FB] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-6 rounded-md mt-2 text-[13px] " +
                      dmsansfont
                    }
                    aria-label="Schedule a call"
                    aria-haspopup="dialog"
                    aria-expanded={isModalOpen ? "true" : "false"}
                  >
                    Schedule Call
                  </button>{" "} */}
                  <Button
                    aria-label="Schedule a call"
                    className="bg-[#3544FB] text-white "
                    size="sm"
                    onClick={() => setIsModalOpen(true)}
                  >
                    Schedule Call
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
