"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import HoverButton from "@/components/ui/HoverButton";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function StaggeredCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(3);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      startIndex: 3,
      skipSnaps: false,
      containScroll: false,
      watchDrag: false,
      watchResize: false,
      watchSlides: false,
    },
    [
      Autoplay({ 
        delay: 3000, 
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit: true 
      })
    ]
  );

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
    },
  ];

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) {
        emblaApi.scrollTo(index);
      }
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="w-full py-4 lg:py-16 lg:pb-10 sm:px-4 overflow-hidden flex flex-col items-center justify-center relative">
      {/* Top Section Copy */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 z-10">
        <span className="bg-slate-200 text-slate-700 text-sm font-semibold px-4 py-1.5 rounded-full tracking-wide">
          Our Services
        </span>
        <h2 className="">What Zoho Services Do We Provide ?</h2>
        <Link href="#all-products">
          <HoverButton className="bg-[#0066FF]  hover:bg-[#0066FF] text-white font-medium text-sm! px-5 py-2.5 rounded-md flex! items-center gap-2 transition active:scale-95">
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
      <div className=" mt-27 hidden lg:block pl-50 overflow-visible">
        <div className="" ref={emblaRef}>
          <div className=" relative h-115  " >
            {products.map((product, index) => {
              let offset = index - selectedIndex;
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
                  className="embla__slide "
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "0",
                    transform: `translateX(calc(-50% + ${translateX}px)) translateY(${translateY}px) scale(${scale})`,
                    zIndex: zIndex,
                    opacity: opacity,
                    transition:
                      "transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 1s cubic-bezier(0.22, 1, 0.36, 1)",
                    willChange: "transform, opacity",
                  }}
                >
                  <div
                    onClick={() => scrollTo(index)}
                    style={{
                      backgroundImage: `url(${product.bgImage})`,
                      backgroundSize: "120%",
                      backgroundPosition: "center",
                    }}
                    className={`w-112.5 h-112.5 ${product.textColor} rounded-[28px] pt-6 px-5 xl:px-8 xl:pt-8 flex flex-col justify-between overflow-hidden  border-white/10 cursor-pointer select-none xl:scale-115`}
                  >
                    {/* Card Header Info */}
                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                        {product.title}
                      </h3>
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
                </div>
              );
            })}
          </div>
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
              className={`w-full h-100 ${product.textColor} rounded-3xl sm:rounded-[28px] pt-6 px-4 sm:px-5 flex flex-col justify-between overflow-hidden  border-white/10`}
            >
              {/* Card Header Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold tracking-tight">
                  {product.title}
                </h3>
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
