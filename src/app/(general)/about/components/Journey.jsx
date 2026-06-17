"use client";

import { GoogleIcon } from "@/icons/Google";
import { Microsoft365Icon } from "@/icons/microsoft";
import { ZohoMailIcon } from "@/icons/Zoho";
import Image from "next/image";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const solutionSectionRef = useRef([]);
  const solutionImagesRef = useRef([]);
  const solutionImageContainerRef = useRef(null);

  const solutions = [
    {
      id: "web-hosting",
      badge: "Web Hosting",
      title: "2018-2019",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "google",
      image: "/revamp/home/google.webp",
    },
    {
      id: "office-365",
      badge: "Web Hosting",
      title: "2019-2020",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "microsoft",
      image: "/revamp/home/microsoft.webp",
    },
    {
      id: "zoho-mail",
      badge: "Web Hosting",
      title: "2020-2021",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "zoho",
      image: "/revamp/home/zoho.webp",
    },
    {
      id: "google-workspace",
      badge: "Web Hosting",
      title: "2021-2022",
      description:
        "Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.",
      logoPlaceholder: "google",
      image: "/revamp/home/google.webp",
    },
    {
      id: "officse-365",
      badge: "Web Hosting",
      title: "2023-2024",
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
          Company Journey
        </h2>
        <p className="text-sm md:text-lg text-[#393939]  mt-4 leading-relaxed">
          Tailored Plans to Elevate and Empower Every Aspect of Your Online
          Presence
        </p>
      </div>

      {/* Main Container with Timeline Line layout */}
      <div
        className=" relative lg:grid lg:grid-cols-12 space-y-30 lg:gap-16 "
        ref={solutionImageContainerRef}
      >
        {solutions.map((item, index)=>(
          <React.Fragment>
             <div
              key={item.id}
              className="relative pl-20 lg:col-span-7"
            >
              {/* Timeline Icon Node Badge */}
              <div className="hidden text-2xl lg:flex absolute left-0 -translate-x-1/2 w-12 h-12 rounded-full bg-white border border-gray-100 shadow-md items-center justify-center z-10 font-bold  text-slate-700">
               {index + 1}
              </div>

              {/* Content Text Block */}
              <div className="space-y-4">
               

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {item.description}
                </p>

                
              </div>

             
            </div>

              <div className="lg:col-span-5 lg:sticky lg:top-[30%]">
                <Image
                  src={item.image}
                  height={1000}
                  width={1000}
                  alt={item.title}
                  className="w-full bg-white object-contain rounded-lg"
                />
              </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
