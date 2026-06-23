"use client";

import Image from "next/image";
import React, { useState, useRef } from "react";

export default function TeamCollaboration() {
  const Data = {
    header: {
      title: "Modern Email Collaboration with Streams",
      paragraph:
        "Bring your team communications together using social-style streams built directly inside your corporate mailbox.",
    },
    tabs: [
      {
        id: "collaborate",
        label: "Collaborate",
        subtitle:
          "Share email drafts with colleagues to get quick feedback before sending, reducing long reply threads.",
        bgStyle: "bg-transparent",
        mediaType: "image",
        mediaSrc: "/revamp/zoho-mail/collaborate.gif",
      },
      {
        id: "socialize",
        label: "Socialize",
        subtitle:
          "Post updates, assign tasks, and tag colleagues on your dedicated team wall to organize your projects.",
        bgStyle: "bg-indigo-50/60",
        mediaType: "image",
        mediaSrc: "/revamp/zoho-mail/socialize.gif",
      },
      {
        id: "integrate",
        label: "Integrate",
        subtitle:
          "Start real-time group conversations directly on emails to keep your team discussions fast and social.",
        bgStyle: "bg-teal-50/60",
        mediaType: "image",
        mediaSrc: "/revamp/zoho-mail/integrate.gif",
      },
    ],
  };

  const [activeTab, setActiveTab] = useState(Data.tabs[0]);
  const scrollContainerRef = useRef(null);

  const handlePrev = () => {
    const currentIndex = Data.tabs.findIndex((tab) => tab.id === activeTab.id);
    const prevIndex = currentIndex === 0 ? Data.tabs.length - 1 : currentIndex - 1;
    setActiveTab(Data.tabs[prevIndex]);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: (prevIndex - 1) * 100, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    const currentIndex = Data.tabs.findIndex((tab) => tab.id === activeTab.id);
    const nextIndex = currentIndex === Data.tabs.length - 1 ? 0 : currentIndex + 1;
    setActiveTab(Data.tabs[nextIndex]);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: nextIndex * 100, behavior: "smooth" });
    }
  };

  return (
    <section className="container mx-auto px-4">
      <div className="relative min-h-[600px] lg:min-h-[920px] w-full overflow-hidden bg-[#FCEDC7] px-6 py-16 md:px-12 lg:px-20 pb-12 lg:pb-0 rounded-[40px] my-16 flex flex-col justify-between">

        <div>
          {/* Top Main Heading */}
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl md:text-5xl">
              {activeTab.headerTitle ?? Data.header.title}
            </h2>
            <p className="mt-5 text-sm md:text-base leading-relaxed text-[#555555] max-w-2xl mx-auto font-medium">
              {activeTab.headerParagraph ?? Data.header.paragraph}
            </p>
          </div>

          {/* Tabs Row */}
          <div className="mt-10 flex justify-center items-center">
            <div className="flex items-center bg-white md:bg-transparent rounded-full px-3 py-1.5 md:p-1 max-w-full sm:max-w-md md:max-w-none shadow-sm md:shadow-none">

              {/* Left Arrow - mobile only */}
              <button
                onClick={handlePrev}
                className="block md:hidden text-gray-400 hover:text-black px-2 transition-colors duration-200"
                aria-label="Previous tab"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>

              {/* Scrollable Tab Track */}
              <div
                ref={scrollContainerRef}
                className="flex items-center overflow-x-auto md:overflow-x-visible gap-1 md:gap-2 snap-x snap-mandatory scrollbar-none max-w-[200px] sm:max-w-[280px] md:max-w-none px-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {Data.tabs.map((tab) => {
                  const isActive = activeTab.id === tab.id;
                  return (
                    <div key={tab.id} className="snap-center shrink-0">
                      <button
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-full px-5 py-2 md:px-6 md:py-2.5 text-xs md:text-sm font-normal md:font-bold transition-all duration-300 whitespace-nowrap ${
                          isActive
                            ? "bg-[#FCEDC7] md:bg-white text-black shadow-none md:shadow-[2px_6px_0px_0px] md:shadow-rose-500/10"
                            : "text-gray-500 hover:text-black md:hover:bg-white/40"
                        }`}
                      >
                        {tab.label}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Arrow - mobile only */}
              <button
                onClick={handleNext}
                className="block md:hidden text-gray-400 hover:text-black px-2 transition-colors duration-200"
                aria-label="Next tab"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>

            </div>
          </div>

          {/* Dynamic Subtitle */}
          <div className="mx-auto mt-6 max-w-2xl text-center">
            <p className="text-base md:text-lg font-medium text-[#222222] transition-opacity duration-300 px-2">
              {activeTab.subtitle}
            </p>
          </div>
        </div>

        {/* ✅ FIXED: Media Container — shows full image without cropping */}
        <div className="relative lg:absolute bottom-0 left-0 lg:left-1/2 lg:-translate-x-1/2 z-10 mt-10 lg:mb-10 w-full max-w-2xl mx-auto">
          <div
            className={`relative w-full transition-colors duration-500 ${activeTab.bgStyle} rounded-[16px] overflow-hidden`}
          >
            {activeTab.mediaType === "video" ? (
              <video
                key={activeTab.mediaSrc}
                src={activeTab.mediaSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto block rounded-[16px]"
              />
            ) : (
              <div className="relative w-full">
                <Image
                  src={activeTab.mediaSrc}
                  alt={activeTab.label}
                  width={800}
                  height={600}
                  className="w-full h-auto block rounded-[16px]"
                  sizes="(max-width: 1024px) 100vw, 672px"
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Background SVG */}
        <div className="absolute bottom-0 left-0 w-full h-2/3 z-0 pointer-events-none">
          <Image
            src="/revamp/zoho-mail/zoho-collaboration.svg"
            alt="Zoho section background graphic"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>

      </div>
    </section>
  );
}
