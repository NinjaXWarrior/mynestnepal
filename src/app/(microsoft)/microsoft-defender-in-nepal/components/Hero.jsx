"use client"
import React from "react";
import DefenderIcon from "./DefenderIcon";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      <section className="relative lg:min-h-screen w-full overflow-hidden  px-4 py-4 sm:py-12 sm:px-6 lg:px-8 flex flex-col items-center justify-between">
        {/* Top Badge */}
        <div className="w-fit md:w-auto self-start md:self-center lg:mt-8 flex justify-start md:justify-center items-center rounded-full bg-gradient-to-r from-[#0078D4]/30 to-[#BD75FD]/30 px-4 py-1.5 text-xs font-medium text-[#1C1C1C] backdrop-blur-sm sm:text-sm">
          Microsoft Defender in Nepal
        </div>

        {/* Main Content Area */}
        <div className="mx-auto max-w-5xl text-left md:text-center mt-6 flex-1 flex flex-col justify-start md:justify-center items-start md:items-center">
          {/* Floating Logo Mock (Left side) - floats right and down */}
          <div className="absolute left-[10%] top-1/4 hidden lg:block animate-float-right-down -rotate-[14.82deg]">
            <DefenderIcon className={"size-18"} />
          </div>

          {/* Floating Badge (Right side) - floats left and up */}
          <div className="absolute right-1 top-1/3 lg:right-[15%] lg:top-1/3 hidden md:block animate-float-left-up">
            <svg
              className="-translate-x-9 -translate-y-2"
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="22"
              viewBox="0 0 23 22"
              fill="none"
            >
              <path
                d="M20.4452 9.76227C23.4161 8.83247 23.2521 4.57357 20.2185 3.87507L3.74362 0.0813697C1.29022 -0.48353 -0.75358 1.99727 0.270319 4.29707L7.24442 19.9625C8.50722 22.7989 12.7057 22.1578 13.0645 19.0738L13.9099 11.8077L20.4452 9.76227Z"
                fill="#2A446F"
              />
            </svg>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#2A446F] px-4 py-2  font-medium text-white shadow-md">
              Secure & Tested
            </span>
          </div>

          {/* Main Heading */}
          <h1 className=" text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">

            <span className="bg-gradient-to-r from-blue-700 to-indigo-900 bg-clip-text text-transparent">
              Microsoft Defender </span> in Nepal: <br className="hidden lg:block" /> Enterprise‑Grade Security for Your Business
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-4xl text-base font-medium leading-relaxed text-[#1C1C1C] sm:text-lg">
            Protect your business with Microsoft Defender’s advanced security, designed to safeguard devices, identities, and data from cyber threats with continuous monitoring and 24/7 support from Nest Nepal.
          </p>

          {/* Call to Action */}
          <div className="flex flex-wrap gap-3 md:gap-4 items-center justify-start md:justify-center mb-5 mt-8">
            <HoverButton
              href="#plans"
              className="inline-flex items-center justify-center font-semibold text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md bg-[#2b4267]"
            >
              View Plans
            </HoverButton>

            <HoverButton
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center font-semibold text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md border border-[#202020]"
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

        {/* Blurred Feature Image/Placeholder Container */}
        <div className="relative w-full max-w-5xl mt-12 mx-auto aspect-[16/9] md:video lg:mt-30 rounded-3xl overflow-hidden">
          <Image
            src={"/revamp/defender/hero.jpg"}
            width={2000}
            height={2000}
            alt={"hi"}
            className="h-full w-full"
          />
        </div>
      </section>
    </>
  );
}
