"use client";

import Image from "next/image";
import React, { useState } from "react";

export default function TeamCollaboration() {
  const Data = {
    header: {
      title: "Connect Your Business Operations on a Single Platform",
      paragraph:
        "Bring your entire organization together with tools that bridge the gap between communication, document creation, and employee engagement.",
    },
    tabs: [
      {
        id: "collaboration",
        label: "Collaboration",
        subtitle:
          "Create, share, and manage files, tasks, and team calendars using our collaborative, document, and sheet editors.",
        bgStyle: "bg-slate-50",
        mediaType: "video",
        mediaSrc: "/video/zoho/zoho_clip1.mp4",
      },
      {
        id: "Communication",
        label: "Communication",
        subtitle:
          "Work from anywhere using secure business email, online meetings, calling, and team chat on any device.",
        bgStyle: "bg-indigo-50/60",
        mediaType: "video",
        mediaSrc: "/video/zoho/zoho_clip1.mp4",
      },
      {
        id: "Engagement",
        label: "Engagement",
        subtitle:
          "Connect your whole company using live town halls, forum posts, shared events, and active peer recognition tools.",
        bgStyle: "bg-teal-50/60",
        mediaType: "video",
        mediaSrc: "/video/zoho/zoho_clip1.mp4",
      },
    ],
  };

  const [activeTab, setActiveTab] = useState(Data.tabs[0]);

  return (
    <section className="container relative min-h-[780px] sm:min-h-[1040px] w-full overflow-hidden bg-[#FFF8F6] px-6 py-16 md:px-12 lg:px-20 rounded-[40px] my-16">
      {/* Top Main Heading Content */}
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl md:text-5xl">
          {activeTab.headerTitle ?? Data.header.title}
        </h2>
        <p className="mt-5 text-sm md:text-base leading-relaxed text-[#555555] max-w-3xl mx-auto font-medium">
          {activeTab.headerParagraph ?? Data.header.paragraph}
        </p>
      </div>

      {/* Tabs Row */}
      <div className="mt-10 flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-2 rounded-full p-1 bg-transparent">
          {Data.tabs.map((tab) => {
            const isActive = activeTab.id === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-6 py-2.5 text-xs md:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-white text-black shadow-[2px_6px_0px_0px] shadow-rose-500/10"
                    : "text-gray-500 hover:text-black hover:bg-white/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Subtitle */}
      <div className="mx-auto mt-6 max-w-2xl text-center">
        <p className="text-base md:text-lg font-medium text-[#222222] transition-opacity duration-300">
          {activeTab.subtitle}
        </p>
      </div>

      {/* Dynamic Media Renderer Container */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10  max-w-5xl shadow-2xl overflow-visible aspect-16/10 w-full">
        {/* Media Window Display Panel */}
        <div
          className={`relative w-full h-full transition-colors duration-500 ${activeTab.bgStyle} flex items-center justify-center`}
        >
          {activeTab.mediaType === "video" ? (
            <video
              key={activeTab.mediaSrc}
              src={activeTab.mediaSrc}
              autoPlay
              muted
              loop
              playsInline
              className="object-cove rounded-t-3xl shadow-md"
            />
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={activeTab.mediaSrc}
                alt={activeTab.label}
                fill
                className="object-cover rounded-t-2xl shadow-md"
                sizes="(max-w-1024px) 100vw, 1024px"
              />
            </div>
          )}
        </div>
      </div>

      {/* Standard Full-Bleed Absolute Background Vector Graphic */}
      <div className="absolute bottom-0 left-0 w-80vw sm:w-full h-30vh sm:h-[50vh] -z-0 pointer-events-none">
        <Image
          src="/revamp/zoho/bgzoho.svg"
          alt="Zoho section background graphic"
          fill
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}
