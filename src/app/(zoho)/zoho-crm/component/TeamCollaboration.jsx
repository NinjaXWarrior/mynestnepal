"use client";

import Image from "next/image";
import { useState } from "react";

const Data = {
  header: {
    title: "Customize Your CRM for Every Team and Workflow",
    paragraph:
      "Customize your sales database to align with your unique business processes. Build custom CRM modules with AI and create dedicated workspaces for different teams.",
  },
  tabs: [
    {
      id: "collaborate",
      label: "Dedicated Teamspaces",
      subtitle:
        "Bring your entire sales cycle from a single, unified database that connects your teams and client information",
      bgStyle: "bg-slate-50",
      mediaType: "video",
      mediaSrc: "/revamp/zoho-crm/dedicated-teamspaces.mp4",
    },
    {
      id: "socialize",
      label: "Zia Module Builder",
      subtitle:
        "Build custom CRM modules, fields, and workflows instantly by simply describing what you need in plain language.",
      bgStyle: "bg-indigo-50/60",
      mediaType: "video",
      mediaSrc: "/revamp/zoho-crm/zia-module-builder.mp4",
    },
    {
      id: "integrate",
      label: "Zia Custom Design",
      subtitle:
        "Generate beautiful, personalized sales pages and dashboards automatically using smart AI layout tools.",
      bgStyle: "bg-teal-50/60",
      mediaType: "image",
      mediaSrc: "/revamp/zoho-crm/zia-custom-design.webp",
    },
  ],
};

export default function TeamCollaboration() {
  const [activeTab, setActiveTab] = useState(Data.tabs[0]);

  return (
    <section className="container">
      <div className="relative w-full overflow-hidden py-16 rounded-2xl sm:my-16">

        {/* Background image — absolute, behind all content */}
        <div className="absolute inset-0 -z-10 pointer-events-none rounded-2xl overflow-hidden">
          <Image
            src="/revamp/zoho-crm/bg-gradient.webp"
            alt="Zoho section background graphic"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Top Main Heading Content */}
        <div className="mx-auto max-w-4xl text-center relative z-10 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1a1a1a]">
            {activeTab.headerTitle ?? Data.header.title}
          </h2>
          <p className="mt-4 text-sm md:text-base leading-relaxed text-[#555555] max-w-2xl mx-auto font-medium">
            {activeTab.headerParagraph ?? Data.header.paragraph}
          </p>
        </div>

        {/* Tabs Row */}
        <div className="mt-8 flex justify-center relative z-10 px-4">
          <div className="inline-flex flex-wrap justify-center gap-2 rounded-full p-1 bg-transparent">
            {Data.tabs.map((tab) => {
              const isActive = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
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
        <div className="mx-auto mt-6 max-w-2xl text-center relative z-10 px-4">
          <p className="text-sm sm:text-base md:text-lg font-medium text-[#222222] transition-opacity duration-300">
            {activeTab.subtitle}
          </p>
        </div>

        {/* Dynamic Media Renderer Container */}
        <div className="relative mx-auto mt-8 max-w-5xl w-full z-10 px-4">
          <div
            className={`relative w-full rounded-xl overflow-hidden shadow-2xl transition-colors duration-500 ${activeTab.bgStyle}`}
          >
            {activeTab.mediaType === "video" ? (
              <video
                key={activeTab.mediaSrc}
                src={activeTab.mediaSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto block"
              />
            ) : (
              <Image
                key={activeTab.mediaSrc}
                src={activeTab.mediaSrc}
                alt={activeTab.label}
                width={1280}
                height={960}
                unoptimized
                className="w-full h-auto block"
                sizes="(max-width: 1024px) 100vw, 1280px"
              />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}