"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
        mediaSrc: "/video/zoho/zoho_clip2.mp4",
      },
      {
        id: "Engagement",
        label: "Engagement",
        subtitle:
          "Connect your whole company using live town halls, forum posts, shared events, and active peer recognition tools.",
        bgStyle: "bg-teal-50/60",
        mediaType: "video",
        mediaSrc: "/video/zoho/zoho_clip3.mp4",
      },
    ],
  };

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = Data.tabs[activeIndex];

  const goPrev = () =>
    setActiveIndex((i) => (i === 0 ? Data.tabs.length - 1 : i - 1));
  const goNext = () =>
    setActiveIndex((i) => (i === Data.tabs.length - 1 ? 0 : i + 1));

  return (
    <section
      className="
        container relative w-full overflow-hidden
        bg-[#FFF8F6] rounded-[24px] sm:rounded-[32px] md:rounded-[40px]
        my-10 sm:my-12 md:my-16
        pt-8 sm:pt-10 md:pt-12
        pb-0
        min-h-[580px] sm:min-h-[700px] md:min-h-[750px] lg:min-h-[900px]
      "
    >
      {/*
        Background landscape — covers the lower portion of the section so
        the hills / waterfall illustration peeks out on both sides of the
        card. Sits behind everything via z-0.
      */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] sm:h-[60%] md:h-[62%] z-0 pointer-events-none">
        <Image
          src="/revamp/zoho/bgzoho.svg"
          alt="Zoho section background graphic"
          fill
          className="object-cover object-bottom"
        />
      </div>

      {/* Header */}
      <div className="mx-auto max-w-6xl text-center relative z-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1a1a1a] md:text-4xl lg:text-5xl">
          {activeTab.headerTitle ?? Data.header.title}
        </h2>
        <p className="mt-3 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#555555] max-w-3xl mx-auto font-medium">
          {activeTab.headerParagraph ?? Data.header.paragraph}
        </p>
      </div>

      {/*
        ── Tabs row ──
        Desktop/tablet (sm+): all tabs shown inline, no arrows.
        Mobile (< sm): slider style — arrows on either side, only the active
        tab + one peek of the next tab visible, matching the screenshot.
      */}

      {/* Mobile slider tabs */}
      <div className="mt-5 flex sm:hidden items-center justify-center gap-2 relative z-10">
        <button
          onClick={goPrev}
          aria-label="Previous tab"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-500 active:scale-95 transition-transform"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-2 overflow-hidden max-w-[220px]">
          {Data.tabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            const isNextPeek = idx === (activeIndex + 1) % Data.tabs.length;
            if (!isActive && !isNextPeek) return null;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
                  isActive
                    ? "bg-white text-black shadow-[2px_4px_0px_0px] shadow-rose-500/10"
                    : "text-gray-400 bg-white/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={goNext}
          aria-label="Next tab"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-500 active:scale-95 transition-transform"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Desktop/tablet tabs — all visible, no arrows */}
      <div className="mt-8 hidden sm:flex justify-center relative z-10">
        <div className="inline-flex flex-wrap justify-center gap-2 rounded-full p-1 bg-transparent">
          {Data.tabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-6 py-2.5 text-sm sm:text-base font-medium transition-all duration-300 ${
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

      {/* Dynamic subtitle */}
      <div className="mx-auto mt-3 sm:mt-5 max-w-2xl text-center relative z-10 px-2">
        <p className="text-sm sm:text-base md:text-lg font-medium text-[#222222] transition-opacity duration-300">
          {activeTab.subtitle}
        </p>
      </div>

      {/*
        ── Media window ──
        Absolutely positioned and flush against the bottom edge of the
        section. Only the TOP corners are rounded — bottom corners are
        square so it reads as flush/cut-off against the section edge.
        Width is narrower than the section so the background landscape
        peeks through on both sides.
      */}
      <div
        className="
          absolute z-10
          bottom-0 left-1/2 -translate-x-1/2
          w-[82%] sm:w-[78%] md:w-[72%]
          max-w-[380px] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl
          max-h-[230px] sm:max-h-[320px] md:max-h-[400px] lg:max-h-[460px] xl:max-h-[550px]
          aspect-[16/11] sm:aspect-[16/10]
        "
      >
        <div
          className={`relative w-full h-full transition-colors duration-500 bg-none flex items-center justify-center rounded-t-2xl sm:rounded-t-3xl rounded-b-none overflow-hidden`}
        >
          {activeTab.mediaType === "video" ? (
            <div className="object-contain w-full h-full">
              <video
                key={activeTab.mediaSrc}
                src={activeTab.mediaSrc}
                autoPlay
                muted
                loop
                playsInline
                className="w-5xl mx-auto rounded-t-2xl sm:rounded-t-3xl rounded-b-none shadow-md"
              />
            </div>
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={activeTab.mediaSrc}
                alt={activeTab.label}
                fill
                className="object-contain rounded-t-2xl sm:rounded-t-3xl rounded-b-none shadow-md"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
