"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import React from "react";
import Button from "@/components/reusables/Button";
const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("copilot");
  return (
    <section className=" py-12 bg-[#FFF8F3]">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container ">
        <div className="grid xl:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div>
              <p
                className={"pb-5 font-medium leading-4 text-xs "}
              >
                <span className="bg-[linear-gradient(85.78deg,rgba(194,80,99,0.3)_4.87%,rgba(211,114,246,0.3)_25.16%,rgba(35,66,212,0.3)_96.68%)] px-3 py-2 rounded-md">
                  <span className="bg-[linear-gradient(90deg,_#EF4455_0%,_#C250C0_31.1%,_#1739D5_100%)] bg-clip-text text-transparent">
                    Copilot
                  </span>
                </span>
              </p>
              <h1
                className={
                  "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[48px] sm:leading-[44px] md:leading-[50px] lg:max-w-xl "
                }
              >
                <span >
                  Microsoft Copilot
                </span>{" "}
                Solutions in Nepal - Smarter Coding with AI
              </h1>
              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl "
                }
              >
                Unlock your coding potential with Copilot: multi-platform tools,
                integrated Git, advanced debugging, and extensive extensions for
                faster app development.
              </p>
              <ul
                className={
                  "flex flex-col  gap-x-8 gap-y-2 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl "
                }
              >
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Real-time Assistance
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Intelligent Debugging
                  </li>
                </>
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Automated Documentation
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    IDE Integration
                  </li>
                </>
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  href="#plans"
                  className="bg-[linear-gradient(106.05deg,#FFADC5_-13.65%,#8483F1_11.72%,#1638D5_60.74%)] text-white"
                  aria-label="View available pricing plans"
                >
                  Check Plans
                </Button>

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
              src="/revamp/microsoft/copilot-hero.webp"
              alt="hero girl"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

const CheckIcon = () => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M10 18C12.1217 18 14.1566 17.1571 15.6569 15.6569C17.1571 14.1566 18 12.1217 18 10C18 7.87827 17.1571 5.84344 15.6569 4.34315C14.1566 2.84285 12.1217 2 10 2C7.87827 2 5.84344 2.84285 4.34315 4.34315C2.84285 5.84344 2 7.87827 2 10C2 12.1217 2.84285 14.1566 4.34315 15.6569C5.84344 17.1571 7.87827 18 10 18ZM13.707 8.707C13.8892 8.5184 13.99 8.2658 13.9877 8.0036C13.9854 7.7414 13.8802 7.49059 13.6948 7.30518C13.5094 7.11977 13.2586 7.0146 12.9964 7.01233C12.7342 7.01005 12.4816 7.11084 12.293 7.293L9 10.586L7.707 9.293C7.5184 9.11084 7.2658 9.01005 7.0036 9.01233C6.7414 9.0146 6.49059 9.11977 6.30518 9.30518C6.11977 9.49059 6.0146 9.7414 6.01233 10.0036C6.01005 10.2658 6.11084 10.5184 6.293 10.707L8.293 12.707C8.48053 12.8945 8.73484 12.9998 9 12.9998C9.26516 12.9998 9.51947 12.8945 9.707 12.707L13.707 8.707Z" fill="#311F10" />
    </svg>
  )
}
