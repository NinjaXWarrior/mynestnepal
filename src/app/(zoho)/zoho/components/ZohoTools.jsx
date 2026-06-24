"use client";

import HoverButton from "@/components/ui/HoverButton";
import Image from "next/image";
import React from "react";

export default function ZohoTools() {
  const toolIcons = [
    { id: "mail",      ariaLabel: "Mail Tool",            imageSrc: "/revamp/zoho/tool1.svg" },
    { id: "docs",      ariaLabel: "Documents Tool",       imageSrc: "/revamp/zoho/tool2.svg" },
    { id: "sheet",     ariaLabel: "Spreadsheet Tool",     imageSrc: "/revamp/zoho/tool3.svg" },
    { id: "show",      ariaLabel: "Presentation Tool",    imageSrc: "/revamp/zoho/tool4.svg" },
    { id: "chat",      ariaLabel: "Chat/Cliq Tool",       imageSrc: "/revamp/zoho/tool5.svg" },
    { id: "meeting",   ariaLabel: "Meeting Tool",         imageSrc: "/revamp/zoho/tool6.svg" },
    { id: "workdrive", ariaLabel: "Cloud Storage Tool",   imageSrc: "/revamp/zoho/tool7.svg" },
  ];

  return (
  <div className="mx-1 sm:mx-0">

      <section
      className="
        container relative w-full overflow-hidden
        bg-[#F2F3F5] rounded-[16px]
        my-10 sm:my-12 md:my-16
        py-10 sm:py-12 md:py-16
        min-h-[360px] sm:min-h-[400px] md:min-h-[414px]
        flex flex-col items-center justify-between
      "
    >
      {/* Heading + subtext */}
      <div className="mx-auto max-w-4xl text-center z-10 relative mt-4 sm:mt-6 md:mt-10">
        <h2 className="font-bold tracking-tight text-[#222222] text-2xl sm:text-3xl lg:text-4xl">
          Symmetrical Tools for Every Business Scenario
        </h2>
        <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-[#171717] max-w-2xl mx-auto font-medium">
          Enable secure collaboration and seamless communication across a
          unified suite, reducing complexity and improving productivity.
        </p>
      </div>

      {/* Icon grid — wraps to 2 rows on small screens, single row from sm+ */}
      <div className="mt-6 sm:mt-8 md:mt-10 flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 md:gap-4 z-10 relative w-full max-w-3xl">
        {toolIcons.map((tool) => (
          <button
            key={tool.id}
            aria-label={tool.ariaLabel}
            className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-pointer shrink-0"
          >
            <div className="relative h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 transition-transform duration-300 group-hover:scale-110">
              <Image
                src={tool.imageSrc}
                alt={tool.ariaLabel}
                fill
                className="object-contain"
              />
            </div>
          </button>
        ))}

        {/* "& more" pill */}
        <button className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 bg-white rounded-xl sm:rounded-2xl flex flex-col items-center justify-center shadow-sm border border-gray-100 text-gray-400 hover:scale-105 transition-all duration-300 cursor-pointer shrink-0">
          <span className="text-[10px] sm:text-xs md:text-base font-medium leading-tight">
            &amp;
          </span>
          <span className="text-[10px] sm:text-xs md:text-base font-medium leading-tight">
            more
          </span>
        </button>
      </div>

      {/* View pricing link */}
      <div className="mt-6 sm:mt-7 md:mt-8 z-10 relative">
        <HoverButton
          href="#plans"
          className="inline-flex items-center gap-2 text-xs sm:text-sm md:text-base font-bold bg-transparent text-[#6691FF] group"
        >
          View pricing plans
          <svg
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 transform group-hover:translate-x-1 transition-transform"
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

      {/*
        Background illustration — full width, anchored to the bottom of the
        section on every screen size. `w-full h-full` on the wrapper +
        `object-cover` + `object-bottom` on the image ensures the landscape
        always spans edge-to-edge horizontally and sits flush at the bottom,
        regardless of the section's height at any breakpoint.
      */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[16px]">
        <Image
          src="/revamp/zoho/bgzoho1.svg"
          alt="Zoho landscape vector graphic overview background layout"
          fill
          className="object-cover object-bottom"
          priority={false}
        />
      </div>
    </section>
  </div>
  );
}