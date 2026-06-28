"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    id: "web-hosting",
    badge: "Web Hosting",
    title: "2018–2019",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
    image: "/revamp/home/google.webp",
  },
  {
    id: "office-365",
    badge: "Office 365",
    title: "2019–2020",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
    image: "/revamp/home/microsoft.webp",
  },
  {
    id: "zoho-mail",
    badge: "Zoho Mail",
    title: "2020–2021",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
    image: "/revamp/home/zoho.webp",
  },
  {
    id: "google-workspace",
    badge: "Google Workspace",
    title: "2021–2022",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
    image: "/revamp/home/google.webp",
  },
  {
    id: "office-365-v2",
    badge: "Cloud Services",
    title: "2023–2024",
    description:
      "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
    image: "/revamp/home/microsoft.webp",
  },
];

export default function Journey() {
  const sectionRefs = useRef([]);
  const imageWrapRefs = useRef([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Init: first image fully visible, rest hidden above
      imageWrapRefs.current.forEach((wrap, i) => {
        if (!wrap) return;
        gsap.set(wrap, {
          clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
        });
      });

      const triggers = [];

      sectionRefs.current.forEach((section, index) => {
        if (!section || index === 0) return;
        const curr = imageWrapRefs.current[index];
        const prev = imageWrapRefs.current[index - 1];
        if (!curr || !prev) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            end: "top 35%",
            scrub: 1,
          },
        });

        tl.to(prev, { clipPath: "inset(0% 0% 100% 0%)", ease: "none" }, 0).to(
          curr,
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
          0
        );

        if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
      });

      return () => triggers.forEach((t) => t.kill());
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="py-8 sm:py-16 container text-gray-900">
      {/* Header */}
      <div className="mb-12 sm:mb-20">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 max-w-xl">
          Company Journey
        </h2>
        <p className="text-sm md:text-lg text-[#393939] mt-4 leading-relaxed">
          Tailored Plans to Elevate and Empower Every Aspect of Your Online
          Presence
        </p>
      </div>

      {/* Two-column layout */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-16">
        {/* Left: scrollable timeline */}
        <div className="lg:col-span-7">
          <div className="relative">
            {/* Vertical line — desktop only */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-3 bottom-3 w-px bg-linear-to-b from-transparent via-gray-300 to-transparent"
            />

            <div className="space-y-12 sm:space-y-24 lg:space-y-36">
              {solutions.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  className="relative flex flex-col-reverse gap-6 sm:block lg:pl-20"
                >
                  {/* Step circle — desktop only */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute left-0 top-0 w-13 h-13 -translate-x-1/2 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center z-10 font-semibold text-slate-600 text-sm select-none"
                  >
                    {index + 1}
                  </div>

                  {/* Inline image — mobile & tablet only */}
                  <div className="lg:hidden mb-5 rounded-xl overflow-hidden  aspect-4/3">
                    <Image
                      src={item.image}
                      width={800}
                      height={600}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      priority={index === 0}
                    />
                  </div>

                  {/* Text content */}
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: sticky stacked images — desktop only */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-[20%]">
            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow">
              {solutions.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => (imageWrapRefs.current[index] = el)}
                  className="absolute inset-0"
                  style={{ willChange: "clip-path" }}
                >
                  <Image
                    src={item.image}
                    fill
                    sizes="(min-width: 1280px) 40vw, 35vw"
                    alt={item.title}
                    className="object-cover"
                    priority={index === 0}
                  />
                  
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
