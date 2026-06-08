"use client";

import Image from "next/image";
import React from "react";

export default function ZohoTools() {
  // Configuration array for the application icons row
  const toolIcons = [
    {
      id: "mail",
      ariaLabel: "Mail Tool",
      strokeColor: "stroke-blue-600",
      // Simple SVG Path representation for the mail envelope icon
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      ),
    },
    {
      id: "docs",
      ariaLabel: "Documents Tool",
      strokeColor: "stroke-indigo-500",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      ),
    },
    {
      id: "sheet",
      ariaLabel: "Spreadsheet Tool",
      strokeColor: "stroke-emerald-600",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 10h16M4 14h16M4 18h16M4 6v12M12 6v12M20 6v12"
        />
      ),
    },
    {
      id: "show",
      ariaLabel: "Presentation Tool",
      strokeColor: "stroke-rose-500",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 4v16M17 4v16M3 8h18M3 16h18"
        />
      ),
    },
    {
      id: "chat",
      ariaLabel: "Chat/Cliq Tool",
      strokeColor: "stroke-sky-500",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      ),
    },
    {
      id: "meeting",
      ariaLabel: "Meeting Tool",
      strokeColor: "stroke-orange-500",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      ),
    },
    {
      id: "workdrive",
      ariaLabel: "Cloud Storage Tool",
      strokeColor: "stroke-cyan-600",
      path: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      ),
    },
  ];

  return (
    <section className="container relative min-h-[414px] w-full overflow-hidden bg-[#F2F3F5] px-6 py-16 md:px-12 lg:px-20 rounded-[40px] flex flex-col items-center justify-between border-2 border-gray-200/10 my-16">
      {/* Content Text Container */}
      <div className="mx-auto max-w-4xl text-center z-10 relative mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-[#1a1a1a] sm:text-3xl md:text-4xl lg:text-5xl">
          There’s tools for every occasion, all under one roof.
        </h2>
        <p className="mt-4 text-sm md:text-base leading-relaxed text-[#444444] max-w-2xl mx-auto font-medium">
          Create, collaborate, and connect securely in a unified platform with
          Zoho Workplace. No more wasting time with disjointed tools.
        </p>
      </div>

      {/* Row of White Application Action Pill Grid Cards */}
      <div className="mt-10 flex flex-wrap justify-center items-center gap-3 md:gap-4 z-10 relative w-full max-w-3xl">
        {toolIcons.map((tool) => (
          <button
            key={tool.id}
            aria-label={tool.ariaLabel}
            className="h-14 w-14 sm:h-16 sm:w-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300 group"
          >
            <svg
              className={`h-7 w-7 sm:h-8 sm:w-8 ${tool.strokeColor} fill-none group-hover:stroke-[2.5px] transition-all`}
              viewBox="0 0 24 24"
            >
              {tool.path}
            </svg>
          </button>
        ))}

        {/* Specialized Last "& more" text loop element block */}
        <button className="h-14 w-14 sm:h-16 sm:w-16 bg-white rounded-2xl flex flex-col items-center justify-center shadow-sm border border-gray-100 text-gray-400 hover:text-black hover:shadow-md transition-all duration-300">
          <span className="text-xs sm:text-sm font-medium leading-tight">
            &amp;
          </span>
          <span className="text-[10px] sm:text-xs font-semibold leading-tight">
            more
          </span>
        </button>
      </div>

      {/* Footer Link Actions Navigation */}
      <div className="mt-4 z-10 relative">
        <a
          href="#plans"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-blue-600 hover:scale-105 transition-transform duration-300 group"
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
        </a>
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
