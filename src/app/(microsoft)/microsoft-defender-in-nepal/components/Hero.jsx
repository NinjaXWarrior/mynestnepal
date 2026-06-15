"use client"
import React from "react";
import DefenderIcon from "./DefenderIcon";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";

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
      <div className="lg:mt-8 inline-flex items-center rounded-full bg-[#cbdcf7] px-4 py-1.5 text-xs font-semibold text-[#1e3a8a] backdrop-blur-sm sm:text-sm">
       Microsoft Defender in Nepal
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl text-center mt-6 flex-1 flex flex-col justify-center items-center">
        {/* Floating Logo Mock (Left side) - floats right and down */}
        <div className="absolute left-[10%] top-1/4 hidden lg:block animate-float-right-down">
          <DefenderIcon className={"size-18"} />
        </div>

        {/* Floating Badge (Right side) - floats left and up */}
        <div className="absolute right-[15%] top-1/3 hidden md:block animate-float-left-up">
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
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
         
          <span className="bg-gradient-to-r from-blue-700 to-indigo-900 bg-clip-text text-transparent">
            Microsoft Defender </span> in Nepal: <br className="hidden lg:block" /> Enterprise‑Grade Security for Your Business
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Protect your business with Microsoft Defender’s advanced security, designed to safeguard devices, identities, and data from cyber threats with continuous monitoring and 24/7 support from Nest Nepal.
        </p>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
          <a href="#plans">

          <button className="w-full sm:w-auto rounded-lg bg-[#2b4267] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#1f3250] transition-colors duration-200">
            View Plans
          </button>
          </a>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-[#2A446F]  px-8 py-3.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md hover:bg-white transition-colors duration-200"
          >
            Get a quotation
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </button>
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
