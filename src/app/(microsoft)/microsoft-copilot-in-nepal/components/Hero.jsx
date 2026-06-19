"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";
import Image from "next/image";
import React from "react";
const Hero = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("copilot");
  return (
    <section className="py-6 2xl:py-12 bg-[#FFF8F3]">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container ">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div>
              <p className={"pb-4 2xl:pb-5 font-medium leading-4 text-xs "}>
                <span className="bg-[#F9C779]/45 px-3 py-2 rounded-full">
                  <span className="  ">AI-Powered Efficiency</span>
                </span>
              </p>
              <h1
              >
                Microsoft Copilot in Nepal: <br className="hidden lg:block" /> Your AI Assistant for Business
              </h1>
              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-2.5 sm:pt-4.5 lg:max-w-xl "
                }
              >
                Enhance the way your team works with Microsoft Copilot,
                delivering smarter collaboration, faster workflows, and AI
                assistance for everyday business tasks.
              </p>
              <ul
                className={
                  "flex flex-col gap-2 xl:gap-4 text-sm sm:text-base leading-5 text-[#242424] pt-6 pb-5 lg:max-w-2xl "
                }
              >
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    AI-Powered Workflow Automation
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Seamless Microsoft Integration
                  </li>
                </>
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Real-Time Document & Email Assistance
                  </li>
                </>
              </ul>

              <div className="flex flex-wrap gap-3 md:gap-4 items-start justify-start mb-5 mt-2">
                <HoverButton
                  href="#plans"
                  className="inline-flex items-center justify-center font-medium text-sm sm:text-base px-4 py-2 sm:px-5 sm:py-2.5 rounded-md bg-[#37482D] text-white"
                >
                  View Plans
                </HoverButton>

                <HoverButton
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-start sm:items-center justify-center font-medium text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-md border border-[#37482D] text-[#37482D]"
                >
                  <span className="flex items-center gap-2">
                    Get Quotation
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
                    >
                      <path d="M13 5H19V11" />
                      <path d="M19 5L5 19" />
                    </svg>
                  </span>
                </HoverButton>
              </div>
            </div>
          </div>
          <div className="flex mt-10 lg:mt-0 items-center justify-center h-full w-full relative">
            <Image
              width={2000}
              height={2000}
              src="/revamp/microsoft/copilot-hero.webp"
              alt="hero girl"
              className="object-contain 2xl:scale-115"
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
      <path fillRule="evenodd" clipRule="evenodd" d="M10 18C12.1217 18 14.1566 17.1571 15.6569 15.6569C17.1571 14.1566 18 12.1217 18 10C18 7.87827 17.1571 5.84344 15.6569 4.34315C14.1566 2.84285 12.1217 2 10 2C7.87827 2 5.84344 2.84285 4.34315 4.34315C2.84285 5.84344 2 7.87827 2 10C2 12.1217 2.84285 14.1566 4.34315 15.6569C5.84344 17.1571 7.87827 18 10 18ZM13.707 8.707C13.8892 8.5184 13.99 8.2658 13.9877 8.0036C13.9854 7.7414 13.8802 7.49059 13.6948 7.30518C13.5094 7.11977 13.2586 7.0146 12.9964 7.01233C12.7342 7.01005 12.4816 7.11084 12.293 7.293L9 10.586L7.707 9.293C7.5184 9.11084 7.2658 9.01005 7.0036 9.01233C6.7414 9.0146 6.49059 9.11977 6.30518 9.30518C6.11977 9.49059 6.0146 9.7414 6.01233 10.0036C6.01005 10.2658 6.11084 10.5184 6.293 10.707L8.293 12.707C8.48053 12.8945 8.73484 12.9998 9 12.9998C9.26516 12.9998 9.51947 12.8945 9.707 12.707L13.707 8.707Z" fill="#311F10" />
    </svg>
  )
}
