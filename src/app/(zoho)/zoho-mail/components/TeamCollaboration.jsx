"use client";

import Image from "next/image";
import React, { useState } from "react";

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
        bgStyle: "bg-slate-50",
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

  return (
    <section className="container ">
    <div className="container relative min-h-[920px] w-full overflow-hidden bg-[#FCEDC7] px-6 py-16 md:px-12 lg:px-20 rounded-[40px] my-16">
        {/* Top Main Heading Content */}
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl md:text-5xl">
          {activeTab.headerTitle ?? Data.header.title}
        </h2>
        <p className="mt-5 text-sm md:text-base leading-relaxed text-[#555555] max-w-2xl mx-auto font-medium">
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
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 mb-10 max-w-2xl shadow-2xl overflow-visible aspect-4/3 w-full">
        {/* Media Window Display Panel */}
        <div
          className={`relative w-full h-full transition-colors duration-500 ${activeTab.bgStyle} flex items-center justify-center`}
        >
          {activeTab.mediaType === "video" ? (
            <video
              key={activeTab.mediaSrc}
              src={activeTab.mediaSrc}
              autoPlay
              loop
              muted
              playsInline
              className="object-cover shadow-md"
            />
          ) : (
            <div className="relative w-full h-full">
              <Image
                src={activeTab.mediaSrc}
                alt={activeTab.label}
                fill
                className="object-cover shadow-md"
                sizes="(max-w-1024px) 100vw, 1024px"
              />
            </div>
          )}
        </div>
      </div>

      {/* Standard Full-Bleed Absolute Background Vector Graphic */}
     {/* Standard Full-Bleed Absolute Background Vector Graphic */}
      {/* Changed to object-contain and gave the wrapper clear boundaries so the SVG is 100% uncropped */}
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
