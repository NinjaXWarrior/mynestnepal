"use client";

import HoverButton from "@/components/ui/HoverButton";
import Image from "next/image";
import React from "react";

export default function ZohoTools() {
  // Clean configuration array referencing sequential static image assets
  const toolIcons = [
    {
      id: "mail",
      ariaLabel: "Mail Tool",
      imageSrc: "/revamp/zoho/tool1.svg",
    },
    {
      id: "docs",
      ariaLabel: "Documents Tool",
      imageSrc: "/revamp/zoho/tool2.svg",
    },
    {
      id: "sheet",
      ariaLabel: "Spreadsheet Tool",
      imageSrc: "/revamp/zoho/tool3.svg",
    },
    {
      id: "show",
      ariaLabel: "Presentation Tool",
      imageSrc: "/revamp/zoho/tool4.svg",
    },
    {
      id: "chat",
      ariaLabel: "Chat/Cliq Tool",
      imageSrc: "/revamp/zoho/tool5.svg",
    },
    {
      id: "meeting",
      ariaLabel: "Meeting Tool",
      imageSrc: "/revamp/zoho/tool6.svg",
    },
    {
      id: "workdrive",
      ariaLabel: "Cloud Storage Tool",
      imageSrc: "/revamp/zoho/tool7.svg",
    },
  ];

  return (
    <section className="container relative min-h-[414px] w-full overflow-hidden bg-[#F2F3F5] px-6 py-16 md:px-12 lg:px-20 rounded-[40px] flex flex-col items-center justify-between border-2 border-gray-200/10 my-16">
      {/* Content Text Container */}
      <div className="mx-auto max-w-4xl text-center z-10 relative mt-10">
        <h2 className="font-bold tracking-tight text-[#222222]">
          Symmetrical Tools for Every Business Scenario
        </h2>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#171717] max-w-2xl mx-auto font-medium">
          Enable secure collaboration and seamless communication across a
          unified suite, reducing complexity and improving productivity.
        </p>
      </div>

      {/* Row of White Application Action Pill Grid Cards */}
      <div className="mt-10 flex flex-wrap justify-center items-center gap-3 md:gap-4 z-10 relative w-full max-w-3xl">
        {toolIcons.map((tool) => (
          <button
            key={tool.id}
            aria-label={tool.ariaLabel}
            className="h-14 w-14 sm:h-16 sm:w-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-pointer"
          >
            <div className="relative h-7 w-7 sm:h-8 sm:w-8 transition-transform duration-300 group-hover:scale-110">
              <Image
                src={tool.imageSrc}
                alt={tool.ariaLabel}
                fill
                className="object-contain"
              />
            </div>
          </button>
        ))}

        {/* Specialized Last "& more" text loop element block */}
        <button className="h-14 w-14 sm:h-16 sm:w-16 bg-white rounded-2xl flex flex-col items-center justify-center shadow-sm border border-gray-100 text-gray-400 hover:scale-105 transition-all duration-300 cursor-pointer">
          <span className="text-xs sm:text-lg font-medium leading-tight">
            &amp;
          </span>
          <span className="text-sm sm:text-lg font-medium  leading-tight">
            more
          </span>
        </button>
      </div>

      {/* Footer Link Actions Navigation */}
      <div className="mt-8 z-10 relative">
        <HoverButton
          href="#plans"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold bg-transparent text-[#6691FF] group"
        >
          View pricing plans
          <svg
            className="h-4 w-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </HoverButton>
      </div>

      {/* Background Graphic Base Wrapper Illustration */}
      <div className="absolute w-full h-full z-0 pointer-events-none overflow-visible">
        <Image
          src="/revamp/zoho/bgzoho1.svg"
          alt="Zoho landscape vector graphic overview background layout"
          width={1420}
          height={700}
          className="object-cover bottom-0"
        />
      </div>
    </section>
  );
}