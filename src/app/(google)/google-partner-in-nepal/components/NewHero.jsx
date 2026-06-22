"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Modal from "@/components/reusables/Modal";
import "../index.css";
import GAnimated from "./GAnimatedRadar";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";

const GOOGLE_PRODUCTS = [
  { name: "Google Workspace", icon: "/revamp/google/google.svg", link: "/g-suite/" },
  { name: "Google Cloud Console", icon: "/revamp/google/google-cloud.svg", link: "/google-cloud/" },
];

export default function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative w-full flex items-center overflow-hidden py-4 lg:py-6">
      {/* <Image
        src="/revamp/google/gradient.webp"
        alt="Background Pattern"
        fill
        quality={80}
        priority={true} // Changed to true since it's a critical above-the-fold background
        className="object-cover object-center -z-10 pointer-events-none"
      /> */}

      {/* Parent Grid Container */}
      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-stretch items-center relative z-10">
        {/* Left Side: Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-2 md:space-y-6">
          <span className="g-partner-hero px-4 py-1.5 rounded-full text-sm font-medium text-[#000000] border-white/80 tracking-wide shadow-sm">
            Google Partner
          </span>

          <h1 className="text-4xl md:text-[48px] font-bold leading-[1.15] text-gray-900 tracking-tight antialiased">
            Nepal's Trusted Google Partner - Smart Productivity & Collaboration
          </h1>

          <p className="text-[#282828] md:text-lg leading-relaxed max-w-xl font-normal">
            Being an authorized Google Partner in Nepal, Nest Nepal provides
            seamless Workspace migrations, expert cloud consulting, and 24/7
            local support for businesses.
          </p>

          {/* Action Buttons */}
          <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />

          {/* THE BUTTON FIX: Changed from flex-wrap to flex-row and stripped w-full on mobile items */}
          <div className="flex flex-wrap items-start justify-start gap-4 pt-2 w-full">
            <a
              href="/g-suite#plans"
              className="sm:flex-initial"
              rel="noopener noreferrer"
            >
              <HoverButton className="bg-[#0061FF] hover:bg-[#0061FF] text-white rounded-lg transition text-center w-full ">
                View Plans
              </HoverButton>
            </a>

            <HoverButton
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a quotation"
              className="flex-initial text-[#202020] rounded-lg border border-[#202020] transition flex items-center justify-center gap-2"
            >
              <span className="flex items-center justify-center gap-2">
                <span>Get a quotation</span>
                <MoveUpRight className="w-4 h-4" />
              </span>
            </HoverButton>
          </div>

          {/* Bottom Products Row */}
          <div className="pt-2 space-y-3 w-full">
            <p className="uppercase font-bold tracking-wider text-[#282828] text-sm sm:text-base">
              All of our Google Products
            </p>

            <div className="flex items-center -space-x-5 isolation">
              {GOOGLE_PRODUCTS.map((product, idx) => (
                <Link
                  href={product.link}
                  key={idx}
                  className="relative hover:z-10 transition-all duration-200"
                >
                  <div className="size-14 overflow-hidden rounded-full bg-white flex items-center justify-center hover:scale-110 transition border-2 border-gray-200">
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
        {/* THE GRADIENT FIX: Ensured background-transparent and proper composition */}
        <div className="lg:col-span-6 relative w-full flex items-center justify-center min-h-[300px] md:min-h-[400px] bg-transparent">
          {/* MOBILE VIEW */}
          <div className="block lg:hidden relative w-full max-w-[400px] aspect-square bg-transparent">
            <Image
              src="/revamp/google/hero.png"
              alt="Google Workspace Dashboard Mockup"
              fill
              priority
              className="object-contain mix-blend-multiply" // Added mix-blend-multiply in case your image has a solid white backdrop block
            />
          </div>

          {/* DESKTOP VIEW */}
          <div className="hidden lg:flex absolute xl:scale-110 inset-0 w-full h-full items-center justify-center">
            <GAnimated />
          </div>
        </div>
      </div>
    </section>
  );
}
