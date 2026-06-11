"use client";

import React, { useState } from 'react';
import { FlipReveal, FlipRevealItem } from "@/components/home/ui/flip-reveal";
import { ToggleGroup, ToggleGroupItem } from "@/components/home/ui/toggle-group";
import { DjangoLogo, NodeIcon, ShopIcon, TomcatIcon, WindowLogo } from '@/icons/tempIcons';


const platforms = [
  { id: 1, name: 'Web App', icon: <ShopIcon />, color: 'bg-green-100 text-green-600', category: 'code-based' },
  { id: 2, name: 'Tomcat', icon: <TomcatIcon />, color: 'bg-amber-100 text-amber-600', category: 'hosting' },
  { id: 3, name: 'Node.js', icon: <NodeIcon />, color: 'bg-stone-100 text-stone-700', category: 'code-based' },
  { id: 4, name: 'Django', icon: <DjangoLogo />, color: 'bg-emerald-100 text-emerald-800 font-serif font-bold text-xl', category: 'code-based' },
  { id: 5, name: 'Node.js Alt', icon: <NodeIcon />, color: 'bg-stone-100 text-green-600', category: 'vps' },
  { id: 6, name: 'Windows/MS', icon: <WindowLogo />, color: 'bg-blue-100 text-blue-500', category: 'business' },
];

export default function DjangoHosting() {
  const [activeTab, setActiveTab] = useState("all");

  // Filter platforms based on active tab
  const filteredPlatforms = activeTab === "all" 
    ? platforms 
    : platforms.filter(p => p.category === activeTab);

  return (
    <section className="   xl:px-0 py-6 md:py-12 space-y-18 container  antialiased">
      <div className=" container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-block">
            <span className="home-badge text-xs font-semibold px-4 py-1.5 rounded-full ">
              Web Hosting
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
            Django Hosting
          </h1>

          {/* Description */}
          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
            Switching to UltaMail is simple. Our migration tool works with any provider
            and securely copies all your emails and folders in just a few steps, so you can
            keep working without interruptions. If you need help at any point, our support
            team is ready to assist.
          </p>

          {/* Features Checklist */}
          <ul className="space-y-3 pt-2">
            {[1, 2, 3].map((_, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 text-sm">
                <svg
                  className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Contrary to popular belief, Lorem Ipsum is not simply random text.</span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <div className="pt-4">
            <button className="bg-gradient-to-b from-blue-900 to-blue-950 hover:from-blue-800 hover:to-blue-900 text-white font-medium text-sm px-6 py-3 rounded-lg shadow-md transition duration-200">
              Check Plans
            </button>
          </div>
        </div>

        {/* Right Column: Visual Component Grid */}
        <div className="lg:col-span-5   space-y-8 ">

          {/* Top Filter Bar */}
          <ToggleGroup
            type="single"
            className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit mx-auto p-1.5 rounded-xl flex flex-wrap items-center gap-1 md:gap-2 shadow-inner"
            value={activeTab}
            onValueChange={(value) => value && setActiveTab(value)}
          >
            <ToggleGroupItem
              value="all"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              All
            </ToggleGroupItem>
            <ToggleGroupItem
              value="code-based"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Code-Based
            </ToggleGroupItem>
            <ToggleGroupItem
              value="hosting"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Hosting
            </ToggleGroupItem>
            <ToggleGroupItem
              value="vps"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              VPS
            </ToggleGroupItem>
            <ToggleGroupItem
              value="business"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Business
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Icons Grid Layout with FlipReveal */}
          <FlipReveal
            className="grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-xl  p-6"
            keys={[activeTab]}
            showClass="flex"
            hideClass="hidden"
          >
            {platforms.map((platform) => (
              <FlipRevealItem key={platform.id} flipKey={platform.category}>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  {/* Icon Wrapper Card */}
                  <div className="w-20 h-20 bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:shadow-lg group-hover:-translate-y-0.5 transition duration-200">
                    <div className="w-14 h-14 min-w-14 min-h-14 rounded-xl flex items-center justify-center shrink-0">
                      {platform.icon}
                    </div>
                  </div>
                  {/* Caption label */}
                  <span className="text-xs text-slate-500 font-medium group-hover:text-slate-800 transition">
                    {platform.name}
                  </span>
                </div>
              </FlipRevealItem>
            ))}
          </FlipReveal>

        </div>

      </div>



           <div className=" container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

             <div className="lg:col-span-5  space-y-8 ">

          {/* Top Filter Bar */}
          <ToggleGroup
            type="single"
            className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] w-fit mx-auto p-1.5 rounded-xl flex flex-wrap items-center gap-1 md:gap-2 shadow-inner"
            value={activeTab}
            onValueChange={(value) => value && setActiveTab(value)}
          >
            <ToggleGroupItem
              value="all"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              All
            </ToggleGroupItem>
            <ToggleGroupItem
              value="code-based"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Code-Based
            </ToggleGroupItem>
            <ToggleGroupItem
              value="hosting"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Hosting
            </ToggleGroupItem>
            <ToggleGroupItem
              value="vps"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              VPS
            </ToggleGroupItem>
            <ToggleGroupItem
              value="business"
              className="bg-transparent data-[state=on]:bg-white data-[state=on]:text-slate-950 text-slate-300 hover:text-white text-xs font-medium px-4 py-2 rounded-lg transition"
            >
              Business
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Icons Grid Layout with FlipReveal */}
          <FlipReveal
            className="grid grid-cols-3 justify-items-center items-center min-h-80 bg-[#ececec5e] rounded-xl  p-6"
            keys={[activeTab]}
            showClass="flex"
            hideClass="hidden"
          >
            {platforms.map((platform) => (
              <FlipRevealItem key={platform.id} flipKey={platform.category}>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  {/* Icon Wrapper Card */}
                  <div className="w-20 h-20 bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 group-hover:shadow-lg group-hover:-translate-y-0.5 transition duration-200">
                    <div className="w-14 h-14 min-w-14 min-h-14 rounded-xl flex items-center justify-center shrink-0">
                      {platform.icon}
                    </div>
                  </div>
                  {/* Caption label */}
                  <span className="text-xs text-slate-500 font-medium group-hover:text-slate-800 transition">
                    {platform.name}
                  </span>
                </div>
              </FlipRevealItem>
            ))}
          </FlipReveal>

        </div>

        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-block">
            <span className="home-badge text-xs font-semibold px-4 py-1.5 rounded-full ">
              Web Hosting
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
            Google Workspace
          </h1>

          {/* Description */}
          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
            Switching to UltaMail is simple. Our migration tool works with any provider
            and securely copies all your emails and folders in just a few steps, so you can
            keep working without interruptions. If you need help at any point, our support
            team is ready to assist.
          </p>

          {/* Features Checklist */}
          <ul className="space-y-3 pt-2">
            {[1, 2, 3].map((_, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 text-sm">
                <svg
                  className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Contrary to popular belief, Lorem Ipsum is not simply random text.</span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <div className="pt-4">
            <button className="bg-gradient-to-b from-blue-900 to-blue-950 hover:from-blue-800 hover:to-blue-900 text-white font-medium text-sm px-6 py-3 rounded-lg shadow-md transition duration-200">
              Check Plans
            </button>
          </div>
        </div>

        {/* Right Column: Visual Component Grid */}
       

      </div>
      
    </section>
  );
}