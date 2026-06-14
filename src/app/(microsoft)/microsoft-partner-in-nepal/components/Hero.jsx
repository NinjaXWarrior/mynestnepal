"use client";

import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import CountUp from "react-countup";

const MICROSOFT_PRODUCTS = [
  {
    name: "Copilot",
    icon: "/revamp/microsoft/badge1.png",
    link: "/microsoft-copilot-in-nepal/",
  },
  {
    name: "Defender",
    icon: "/revamp/microsoft/badge2.png",
    link: "/microsoft-defender-in-nepal/",
  },
  {
    name: "Office365",
    icon: "/revamp/microsoft/badge3.png",
    link: "/microsoft-office-365/",
  },
  {
    name: "PowerBi",
    icon: "/revamp/microsoft/badge4.png",
    link: "/microsoft-power-bi-in-nepal/",
  },
  {
    name: "LTSC",
    icon: "/revamp/microsoft/badge5.png",
    link: "/microsoft-office-ltsc/",
  },
];

export default function MicrosoftHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <section className="relative w-full flex items-center overflow-hidden px-6 py-0 md:px-16 lg:px-24 lg:py-16">
      {/* Dynamic Background Mesh */}
      <div
        className="absolute inset-0 -z-10 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(33,123,254,0.08) 0%, rgba(7,142,251,0.08) 24%, rgba(172,135,235,0.08) 65%, rgba(238,77,93,0.08) 100%)",
        }}
      />

      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Parent Grid Container */}
      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-stretch items-center relative z-10">
        {/* Left Side: Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-2 md:space-y-6">
          <span
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(255,255,255,0.48), rgba(255,255,255,0.48)), linear-gradient(90deg, rgba(33,123,254,0.304) -142.06%, rgba(7,142,251,0.304) -12.46%, rgba(172,135,235,0.304) 101%, rgba(238,77,93,0.304) 306.6%)",
            }}
            className="px-4 py-1.5 rounded-full text-xs font-bold text-gray-700 tracking-wide shadow-sm"
          >
            Microsoft Partner
          </span>

          <h1 className="text-4xl md:text-[48px] font-bold leading-[1.15] text-gray-900 tracking-tight antialiased">
            Trusted Microsoft Partner in Nepal - Cloud & Business
            Transformation
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl font-normal antialiased">
            Nest Nepal is a certified Microsoft Partner based in Kathmandu,
            Nepal. We simplify the entire licensing and onboarding process so
            you can focus on growth along with genuine Microsoft products.
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-row items-center gap-4 pt-2 w-full">
            <a
              href="#services"
              className="flex-1 sm:flex-initial"
              rel="noopener noreferrer"
            >
              <HoverButton className="bg-[#0067B8] hover:bg-[#0067B8]/90 text-white font-semibold rounded-lg transition text-center text-sm px-4 py-2.5 w-full whitespace-nowrap">
                View all our products
              </HoverButton>
            </a>

            <HoverButton
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a quotation"
              className="flex-1 sm:flex-initial text-[#0067B8] font-semibold rounded-lg border border-[#0067B8] transition text-sm flex items-center justify-center gap-2 px-4 py-2.5 whitespace-nowrap"
            >
              <span className="flex items-center justify-center gap-2">
                <span>Get a quotation</span>
                <MoveUpRight className="w-4 h-4" />
              </span>
            </HoverButton>
          </div>

          {/* Bottom Products Row */}
          <div className="pt-6 space-y-3 w-full">
            <p className="uppercase font-bold tracking-wider text-gray-700 text-sm">
              All of our Microsoft Products
            </p>

            <div className="flex items-center -space-x-5 isolation">
              {MICROSOFT_PRODUCTS.map((product, idx) => (
                <Link
                  href={product.link}
                  key={idx}
                  className="relative hover:z-10 transition-all duration-200"
                >
                  <div className="size-14 overflow-hidden rounded-full bg-white flex items-center justify-center hover:scale-110 transition border-2 border-gray-200 shadow-sm">
                    <Image
                      src={product.icon}
                      alt={product.name}
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Responsive Column */}
        {/* Mirroring Google layout structure with modern grid support */}
        <div className="lg:col-span-6 relative w-full flex items-center justify-center min-h-[300px] md:min-h-[400px] bg-transparent">
          {/* MOBILE VIEW: Only the image shows up here */}
          <div className="block lg:hidden relative w-full max-w-[400px] aspect-[7/6] bg-transparent">
            <Image
              src="/revamp/microsoft/mshero1.png"
              alt="Microsoft Partner Dashboard Mockup"
              fill
              priority
              className="object-contain object-bottom mix-blend-multiply scale-115"
            />
          </div>

          {/* DESKTOP VIEW: Grid containing both image AND stats column */}
          <div className="hidden lg:grid grid-cols-12 gap-6 w-full h-full items-center">
            {/* Desktop Hero Image */}
            <div className="col-span-8 relative w-full h-[450px]">
              <Image
                src="/images/optimized/microsoft-partner/hero.png"
                alt="Microsoft Partner Dashboard Mockup"
                fill
                priority
                className="object-contain mix-blend-multiply"
              />
            </div>

            {/* Desktop Stats and Logo Sub-Column */}
            <div className="col-span-4 flex flex-col items-end justify-center space-y-6 text-right">
              {/* Partner Logo */}
              <div className="flex flex-col items-end">
                <Image
                  src="/images/optimized/microsoft-partner/logo.png"
                  alt="Microsoft Partner Badge"
                  width={56}
                  height={56}
                  className="object-contain"
                />
                <p className="text-[#0067B8] font-black tracking-widest text-xs md:text-sm pt-2">
                  TRUSTED BY
                </p>
              </div>

              {/* Live Counters */}
              <div className="flex flex-col gap-6 w-full">
                <div>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#0067B8] leading-none">
                    <CountUp
                      end={15}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                    k+
                  </p>
                  <span className="text-[11px] md:text-xs font-medium text-gray-500 block mt-1">
                    Customers Satisfied
                  </span>
                </div>

                <div>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#0067B8] leading-none">
                    <CountUp
                      end={10}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                    k+
                  </p>
                  <span className="text-[11px] md:text-xs font-medium text-gray-500 block mt-1">
                    Websites Hosted
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
