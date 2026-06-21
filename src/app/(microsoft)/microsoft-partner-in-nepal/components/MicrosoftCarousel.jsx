"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";


export default function MicrosoftCarousel() {
  const [activeIndex, setActiveIndex] = useState(3); // Centered default (Zoho CRM)
  const [isHovered, setIsHovered] = useState(false);
  const autoplayTimer = useRef(null);

  const products = [
    {
      id: "microsoft-365",
      title: "Microsoft 365",
      image: "/revamp/microsoft-partner/microsoft-365.webp",
      bgImage: "/revamp/microsoft-partner/microsoft-365-bg.webp",
      textColor: "text-[#0F172A]",
      accentColor: "bg-[#0078D4]", // Microsoft Blue
      description:
        "Boost productivity with Microsoft's cloud-based suite of apps, including Outlook, Word, Excel, Teams, and OneDrive. Work, collaborate, and communicate securely from anywhere.",
      bg: "/revamp/microsoft/365.png",
      link: "/microsoft-office-365"
    },
    {
      id: "microsoft-copilot",
      title: "Microsoft Copilot",
      image: "/revamp/microsoft-partner/copilot.webp",
      bgImage: "/revamp/microsoft/copilot.png",
      textColor: "text-slate-900",
      accentColor: "bg-gradient-to-r from-[#2884FF] to-[#A342FF]", // Copilot Gradient theme
      description:
        "Enhance productivity with AI-powered assistance across Microsoft applications. Copilot helps automate tasks, generate content, analyze data, and streamline everyday work.",
      bg: "/revamp/microsoft/copilot.png",
      link: "/microsoft-copilot-in-nepal"


    },
    {
      id: "microsoft-azure",
      title: "Microsoft Azure",
      image: "/revamp/microsoft-partner/azure.webp",
      bgImage: "/revamp/microsoft-partner/azure-bg.webp",
      textColor: "text-slate-900",
      accentColor: "bg-[#008AD7]", // Azure Blue
      description:
        "Build, deploy, and scale applications with Microsoft's powerful cloud platform. Azure provides flexible, secure, and reliable infrastructure for businesses of all sizes.",
      bg: "/revamp/microsoft/defender.png",
      link: "/microsoft-azure"


    },
    {
      id: "microsoft-defender",
      title: "Microsoft Defender",
      image: "/revamp/microsoft-partner/defender.webp",
      bgImage: "/revamp/microsoft-partner/defender-bg.webp",
      textColor: "text-slate-900",
      accentColor: "bg-[#107C41]", // Security/Defender Deep Green
      description:
        "Protect your business from cyber threats with advanced endpoint, identity, and email security. Microsoft Defender helps safeguard devices, users, and data with enterprise-grade protection.",
      bg: "/revamp/microsoft/defender.png",
      link: "/microsoft-defender-in-nepal"



    },
    {
      id: "microsoft-power-bi",
      title: "Microsoft Power BI",
      image: "/revamp/microsoft-partner/power-bi.webp",
      bgImage: "/revamp/microsoft-partner/powerbi-bg.webp",
      textColor: "text-[#0F172A]",
      accentColor: "bg-[#F2C811]", // Power BI Yellow
      description:
        "Connect your business databases to create interactive dashboards, visual reports, and automated summaries that support faster decision-making.",
      bg: "/revamp/microsoft/powerbi.png",
      link: "/microsoft-power-bi-in-nepal"


    }
  ];

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  // Autoplay loop setup matching continuous interactive states
  useEffect(() => {
    if (!isHovered) {
      autoplayTimer.current = setInterval(() => {
        nextSlide();
      }, 3000); // Transitions safely every 3 seconds
    }

    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isHovered]);

  return (
    <section className="w-full py-4 lg:pt-5 lg:pb-20 sm:px-4 overflow-x-hidden overflow-y-visible flex flex-col items-center justify-between relative" id="microsoft-services">
      <div className="absolute inset-0 bg-linear-to-b from-white"></div>
      {/* Top Section Copy */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 z-10">
        <span className="bg-slate-200 text-slate-700 text-sm font-semibold px-4 py-1.5 rounded-full tracking-wide">
          Our Services
        </span>
        <h2 className="">What Microsoft Services Do We Provide?</h2>

      </div>

      {/* Carousel View - Desktop (lg and above, 1024px+) */}
      <div
        className="hidden lg:block relative w-full  container h-115 mt-24 px-0!"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative w-full h-full xl:scale-115 flex items-center justify-center">
          {products.map((product, index) => {
            let offset = index - activeIndex;
            if (offset < -Math.floor(products.length / 2)) {
              offset += products.length;
            } else if (offset > Math.floor(products.length / 2)) {
              offset -= products.length;
            }

            const absOffset = Math.abs(offset);

            // Straight card staggered layout translations
            const translateX = offset * 135; // Uniform side space gaps
            const scale = 1 - absOffset * 0.07;
            const zIndex = 50 - absOffset; // Active card stays strictly on top
            const translateY = absOffset * 10; // Subtle downward stagger alignment shift
            const opacity = 1;

            return (
              <div
                key={product.id}
                onClick={() => setActiveIndex(index)}
                style={{
                  transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                  zIndex: zIndex,
                  backgroundImage: `url(${product.bgImage})`,
                  backgroundSize: "120%",
                  backgroundPosition: "center",
                  opacity: opacity,
                  transition:
                    "transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 1s cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity",
                }}
                className={`absolute top-0 w-112.5 h-112.5 ${product.textColor} rounded-[28px] pt-6 xl:pt-8 flex flex-col justify-between overflow-hidden  border-white/10 cursor-pointer select-none`}
              >
                {/* Card Header Info */}
                <div className="space-y-3  px-5 xl:px-8 ">
                  <div className="flex justify-between items-center flex-wrap gap-4">
                    <h3 className="text-xl font-bold tracking-tight">
                      {product.title}
                    </h3>
                    <Link href={product.link}>
                      <button className="flex gap-2 items-center text-lg hover:scale-105 duration-200 transition-all">Get Started <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M0.74451 7.6922L14.6406 7.6922M7.69257 14.6403L14.6406 7.6922L7.69257 0.74414" stroke="#1E1E1E" stroke-width="1.48887" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      </button>
                    </Link>
                  </div>
                  <p className="leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Dynamic Inner Simulated Workspace Dashboards */}
                <div
                  className={`${index !== 6 && "w-[100%] "} h-56 text-slate-700 border-t border-x border-slate-200/50 flex items-center justify-center`}
                >
                  {product.image ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={520}
                        height={460}
                        className={`${index !== 6 ? "h-80 sm:h-70 w-[100%] object-contain object-center" : "h-60 object-contain -translate-y-5 object-center"}`}
                      />
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500">Preview</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid View - Mobile & Tablet (below 1024px) */}
      <div className="lg:hidden w-full container mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              style={{
                backgroundImage: `url(${product.bgImage})`,
                backgroundSize: "110vw",
                backgroundPosition: "center",
              }}
              className={`w-full h-[400px] ${product.textColor} rounded-3xl sm:rounded-[28px] pt-6 px-4 sm:px-5 flex flex-col justify-between overflow-hidden  border-white/10`}
            >
              {/* Card Header Info */}
              <div className="space-y-3">
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <h3 className="text-xl font-bold tracking-tight">
                    {product.title}
                  </h3>
                  <button className="hover:scale-105 duration-200 transition-all flex gap-2 items-center">Get Started <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M0.74451 7.6922L14.6406 7.6922M7.69257 14.6403L14.6406 7.6922L7.69257 0.74414" stroke="#1E1E1E" stroke-width="1.48887" stroke-linecap="round" stroke-linejoin="round" />
                  </svg></button>
                </div>
                <p className="leading-relaxed text-sm">
                  {product.description}
                </p>
              </div>

              {/* Dynamic Inner Simulated Workspace Dashboards */}
              <div
                className={`${index !== 6 && "w-[108%] translate-x-5"} h-48 text-slate-700 flex items-center justify-center`}
              >
                {product.image ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={520}
                      height={460}
                      className={`${index !== 6 ? "h-full w-[120%] object-cover object-top" : "h-48 object-contain -translate-y-2 object-center"}`}
                    />
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">Preview</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
