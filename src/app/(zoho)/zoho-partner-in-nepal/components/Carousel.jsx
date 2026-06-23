"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import HoverButton from "@/components/ui/HoverButton";
import Link from "next/link";

export default function StaggeredCarousel() {
  const [activeIndex, setActiveIndex] = useState(3); // Centered default (Zoho CRM)
  const [isHovered, setIsHovered] = useState(false);
  const autoplayTimer = useRef(null);

  const products = [
    {
      id: "zoho-crm",
      title: "Zoho CRM",
      image: "/revamp/zoho/carousel/zoho-crm.svg.webp",
      bgImage: "/revamp/zoho/carousel/crmbg.webp",
      textColor: "text-[#0F172A]",
      accentColor: "bg-blue-600",
      description:
        "Manage leads, customer interactions, sales paths, and business opportunities from a centralized platform designed to improve customer relationships and drive revenue growth. ",
      link: "/zoho-crm"
    },
    {
      id: "zoho-mail",
      title: "Zoho Mail",
      image: "/revamp/zoho/carousel/zohomail.webp",
      bgImage: "/revamp/zoho/carousel/zohomailbg.webp",
      textColor: "text-slate-900",
      accentColor: "bg-blue-600",
      description:
        "Get secure and ad-free business email hosting with custom domains, advanced security features, and integrated collaboration tools for professional communication. ",
      link: "/zoho-mail"

    },
    {
      id: "zepto-mail",
      title: "Zoho ZeptoMail",
      image: "/revamp/zoho/carousel/zepto-mail.webp",
      bgImage: "/revamp/zoho/carousel/zeptomailbg.webp",
      textColor: "text-white",
      accentColor: "bg-indigo-400",
      description:
        "Ensure reliable delivery of transactional emails, including OTPs, notifications, invoices, and system alerts, with high deliverability and secure email infrastructure.",
      link: "/zepto-mail",
      strokeColor: "#ffffff"


    },

    {
      id: "zoho-bigin",
      title: "Zoho Bigin",
      image: "/revamp/zoho/carousel/zoho-bigin.webp",
      bgImage: "/revamp/zoho/carousel/zohobiginbg.webp",
      textColor: "text-white",
      accentColor: "bg-emerald-400",
      description:
        "Simplify customer management with an easy-to-use CRM built specifically for startups, small businesses, and teams looking to optimize sales processes.",
      link: "/zoho-bigin",
      strokeColor: "#ffffff"

    },

    {
      id: "zoho-workplace",
      title: "Zoho Workplace",
      image: "/revamp/zoho/carousel/zoho-workplace.webp",
      bgImage: "/revamp/zoho/carousel/zohoworkplacebg.webp",
      textColor: "text-white",
      accentColor: "bg-sky-400",
      description:
        "Equip your team with a complete suite of productivity and collaboration applications, including email, documents, file storage, meetings, and communication tools.",
      link: "/zoho-workplace",
      strokeColor: "#ffffff"


    },

    {
      id: "zoho-invoice",
      title: "Zoho Invoice",
      image: "/revamp/zoho/carousel/zoho-invoice.webp",
      bgImage: "/revamp/zoho/carousel/zohoinvoicebg.webp",
      textColor: "text-white",
      accentColor: "bg-amber-400",
      description:
        "Create professional invoices, track payments, automate billing processes, and manage customer accounts efficiently while maintaining complete financial visibility.",
      link: "/zoho-invoice",
      strokeColor: "#ffffff"


    },
    {
      id: "zoho-campaign",
      title: "Zoho Campaign",
      image: "/revamp/zoho/carousel/zohocampaign.webp",
      bgImage: "/revamp/zoho/carousel/zohocampaignbg.webp",
      textColor: "text-slate-900",
      accentColor: "bg-orange-600",
      description:
        "Design, automate, and monitor email marketing campaigns to engage customers, nurture leads, improve conversions, and strengthen brand communication.",
      link: "/zoho-campaign"

    },
  ];

  // Infinite looping slide updater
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
    <section className="w-full py-4 lg:py-10 lg:pb-10 sm:px-4 overflow-hidden flex flex-col items-center justify-between relative">
      {/* Top Section Copy */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 z-10">
        <span className="bg-[#0067FF24] text-[#141414] text-sm font-medium px-4 py-1.5 rounded-full tracking-wide">
          Our Services
        </span>
        <h2 className="">What Zoho Services Do We Provide ?</h2>
        <Link href="#all-products">
          <HoverButton className="bg-[#0066FF]  hover:bg-[#0066FF] text-white font-medium rounded-md flex! items-center gap-2 transition active:scale-95">
            <div className="flex gap-2 items-center">
              Explore all products
              <span className="i-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  className="shrink-0size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M4.96326 11.9109L18.8594 11.9109M11.9113 18.859L18.8594 11.9109L11.9113 4.96289"
                    stroke="currentColor"
                    strokeWidth="1.48887"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </HoverButton>
        </Link>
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
                className={`absolute top-0 w-112.5 h-112.5 ${product.textColor} rounded-[28px] pt-6 px-5 xl:px-8 xl:pt-8 flex flex-col justify-between overflow-hidden  border-white/10 cursor-pointer select-none`}
              >
                {/* Card Header Info */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center flex-wrap gap-4">

                    <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                      {product.title}
                    </h3>
                    <Link href={product.link}>
                      <button className="flex gap-2 items-center text-lg hover:scale-105 duration-200 transition-all">Get Started <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M0.74451 7.6922L14.6406 7.6922M7.69257 14.6403L14.6406 7.6922L7.69257 0.74414" stroke={product.strokeColor || "#1E1E1E"} stroke-width="1.48887" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      </button>
                    </Link>
                  </div>
                  <p className="leading-relaxed line-clamp-4">
                    {product.description}
                  </p>
                </div>

                {/* Dynamic Inner Simulated Workspace Dashboards */}
                <div
                  className={`${index !== 6 && "w-[108%] sm:translate-x-10"} h-56 text-slate-700 border-t border-x border-slate-200/50 flex items-center justify-center`}
                >
                  {product.image ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={520}
                        height={460}
                        className={`${index !== 6 ? "h-80 sm:h-70 w-[120%] object-cover object-left" : "h-60 object-contain -translate-y-5 object-center"}`}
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
               <div className="flex items-center justify-between">
                 <h3 className="text-xl font-bold tracking-tight">
                  {product.title}
                </h3>
                   <Link href={product.link}>
                      <button className="flex gap-2 items-center text-lg hover:scale-105 duration-200 transition-all">Get Started <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M0.74451 7.6922L14.6406 7.6922M7.69257 14.6403L14.6406 7.6922L7.69257 0.74414" stroke={product.strokeColor || "#1E1E1E"} stroke-width="1.48887" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      </button>
                    </Link>
               </div>
                <p className="leading-relaxed line-clamp-3 text-sm">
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
