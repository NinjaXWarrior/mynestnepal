"use client";

import { GoogleIcon } from "@/icons/google/Google";
import { Microsoft365Icon } from "@/icons/microsoft";
import { ZohoMailIcon } from "@/icons/Zoho";
import Image from "next/image";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EmailSolutions() {
  const solutionSectionRef = useRef([]);
  const solutionImagesRef = useRef([]);
  const solutionImageContainerRef = useRef(null);

  const solutions = [
    {
      id: "web-hosting",
      badge: "Web Hosting",
      title: "Google Workspace",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "google",
      image: "/revamp/home/google.webp",
    },
    {
      id: "office-365",
      badge: "Web Hosting",
      title: "Microsoft Office 365",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "microsoft",
      image: "/revamp/home/microsoft.webp",
    },
    {
      id: "zoho-mail",
      badge: "Web Hosting",
      title: "Zoho Mail",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "zoho",
      image: "/revamp/home/zoho.webp",
    },
    {
      id: "google-workspace",
      badge: "Web Hosting",
      title: "Google Workspace",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "google",
      image: "/revamp/home/google.webp",
    },
    {
      id: "officse-365",
      badge: "Web Hosting",
      title: "Microsoft Office 365",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "microsoft",
      image: "/revamp/home/microsoft.webp",
    },
  ];

useEffect(() => {
  // Set first image as visible, others as hidden
  if (solutionImagesRef.current[0]) {
    gsap.set(solutionImagesRef.current[0], {
      clipPath: "inset(0% 0% 0% 0%)",
    });
  }
  solutionImagesRef.current.forEach((img, index) => {
    if (index > 0 && img) {
      gsap.set(img, {
        clipPath: "inset(100% 0% 0% 0%)",
      });
    }
  });

  // Create scroll-triggered animations for each section (except the first)
  solutionSectionRef.current.forEach((section, index) => {
    if (!section || !solutionImagesRef.current[index] || index === 0) return;

    const currentImage = solutionImagesRef.current[index];
    const previousImage = solutionImagesRef.current[index - 1];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 60%",   // transition starts when the section top hits 60% of the viewport
        end: "top 40%",     // transition ends at 40% (smooth 20% vh range)
        scrub: 1,           // 1‑second smoothing delay for a fluid feel
      },
    });

    // Overlap both tweens: previous hides while current reveals simultaneously
    tl.to(
      previousImage,
      {
        clipPath: "inset(0% 0% 100% 0%)", // hide from bottom to top
        ease: "none",
        duration: 1,
      },
      0
    ).to(
      currentImage,
      {
        clipPath: "inset(0% 0% 0% 0%)",   // reveal from top to bottom
        ease: "none",
        duration: 1,
      },
      0
    );
  });

  return () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}, []);

  return (
    <section className="py-16  container text-gray-900">
      {/* Top Header Section */}
      <div className=" border-gray-100 pb-10 mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 max-w-xl">
          Choose Your Email Solution Plan
        </h2>
        <p className="text-sm md:text-lg text-[#393939]  mt-4 leading-relaxed">
          Tailored Plans to Elevate and Empower Every Aspect of Your Online
          Presence
        </p>
      </div>

      {/* Main Container with Timeline Line layout */}
      <div
        className="relative lg:grid lg:grid-cols-12 lg:gap-16"
        ref={solutionImageContainerRef}
      >
        {/* Left Column: Scrolling Content Sections */}
        <div className="lg:col-span-6 flex flex-col gap-40">
          {/* Continuous Vertical Central Timeline Line (hidden on small/mobile devices) */}
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-gray-200" />

          {solutions.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (solutionSectionRef.current[index] = el)}
              className="relative pl-20 "
            >
              {/* Timeline Icon Node Badge */}
              <div className="hidden lg:flex absolute left-0 -translate-x-1/2 w-12 h-12 rounded-full bg-white border border-gray-100 shadow-md items-center justify-center z-10 font-bold text-lg text-slate-700">
                {item.logoPlaceholder === "google" && (
                  <span className="text-blue-600 font-extrabold">
                    <GoogleIcon className="size-8" />
                  </span>
                )}
                {item.logoPlaceholder === "microsoft" && (
                  <span className="text-indigo-500 text-sm">
                    <Microsoft365Icon className="size-8" />
                  </span>
                )}
                {item.logoPlaceholder === "zoho" && (
                  <span className="text-blue-500 text-xs">
                    <ZohoMailIcon className="size-7" />
                  </span>
                )}
              </div>

              {/* Content Text Block */}
              <div className="space-y-4">
                <div>
                  <span className="inline-block home-badge text-xs font-semibold px-3 py-1 rounded-full border-blue-100">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2">
                  <button className="bg-linear-to-br from-[#1A326D] to-[#045DC3] hover:bg-[#0B2A6B] text-white  font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200">
                    Check Plans
                  </button>
                </div>
              </div>

              {/* Mobile Image (shown only on small screens) */}
              <div className="lg:hidden mt-8">
                <Image
                  src={item.image}
                  height={1000}
                  width={1000}
                  alt={item.title}
                  className="w-full object-contain rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Stacked Images with ClipPath Reveal */}
        <div className="hidden lg:block lg:col-span-6 h-full relative">
          <div className="mx-auto max-w-2xl px-10 sticky top-20">
            {/* Laptop Frame */}
            <div className="relative overflow-hidden rounded-t-3xl bg-zinc-950 p-3">
              {/* Top Notch */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-center">
                <div className="flex h-6 w-20 items-center justify-center rounded-b-md bg-zinc-950">
                  <div className="size-1.25 rounded-full bg-zinc-800 ring-2 ring-zinc-700/75"></div>
                </div>
              </div>

              {/* Screen Glow */}
              <div className="absolute inset-x-10 bottom-0 h-2 bg-white blur-xl"></div>

              {/* Stacked Images Container */}
              <div className="aspect-16/10 w-full overflow-hidden rounded-t-2xl relative">
                {solutions.map((solution, index) => (
                  <div
                    key={solution.id}
                    ref={(el) => (solutionImagesRef.current[index] = el)}
                    className="absolute inset-0 w-full h-full"
                    style={{
                      clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                      zIndex: index + 1,
                    }}
                  >
                    <Image
                      src={solution.image}
                      alt={solution.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Laptop Base */}
            <div className="-mx-10 pb-1">
              <div className="relative h-4 w-full rounded-b-2xl bg-linear-to-r from-zinc-800 via-zinc-950 to-zinc-800">
                <div className="absolute inset-0 flex items-start justify-center">
                  <div className="h-1.75 w-20 rounded-b-md border-x border-b border-zinc-600/25 bg-linear-to-r from-zinc-800 via-zinc-700 to-zinc-800 opacity-75"></div>
                </div>
                <div className="absolute -bottom-1 left-8 h-1 w-10 rounded-b-full bg-zinc-900"></div>
                <div className="absolute right-8 -bottom-1 h-1 w-10 rounded-b-full bg-zinc-900"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
