"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Modal from "@/components/reusables/Modal";
import "../index.css";
import GAnimated from "./GAnimatedRadar";

const gsvg1 = "/revamp/google/gbadge1.svg";
const gsvg2 = "/revamp/google/gbadge2.svg";
const gsvg3 = "/revamp/google/gbadge3.svg";
const gsvg4 = "/revamp/google/gbadge4.svg";
const gsvg5 = "/revamp/google/gbadge5.svg";

export default function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const productIcons = [
    {
      name: "Gmail",
      color: "text-blue-600",
      path: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101",
      icon: gsvg1,
      link: "/g-suite/",
    },
    {
      name: "Gdrive",
      color: "text-sky-500",
      path: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      icon: gsvg2,
      link: "/g-suite/",
    },
    {
      name: "GMeet",
      color: "text-blue-500",
      path: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4",
      icon: gsvg3,
      link: "/g-suite/",
    },
    {
      name: "Gemini",
      color: "text-emerald-600",
      path: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414",
      icon: gsvg4,
      link: "/g-suite/",
    },
    {
      name: "GDocs",
      color: "text-blue-600",
      path: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5",
      icon: gsvg5,
      link: "/g-suite/",
    },
  ];

  return (
    <section className="relative w-full   flex items-center overflow-hidden px-6 py-8 md:px-16 lg:px-24 lg:py-16 ">
      {/* <div className="absolute inset-0">
        <div className="h-full w-full relative">
          <Image
            src="/revamp/google/bg.webp"
            alt="Zoho Partners Background"
            layout="fill"
            objectFit="cover"
            className="object-cover  select-none pointer-events-none"
          />
        </div>
      </div> */}

      {/* Parent Grid Container */}
      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-stretch items-center relative z-10">
        {/* Left Side: Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6">
          <span className="g-partner-hero px-4 py-1.5 rounded-full text-xs font-bold text-gray-700  border-white/80 tracking-wide shadow-sm">
            Google Partner
          </span>

          <h1 className="text-4xl md:text-[48px] font-bold leading-[1.15] text-gray-900 tracking-tight ">
            Google Partner in Nepal for Productivity & Collaboration
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl font-normal">
            Nest Nepal, an authorized Google Partner in Nepal, provides seamless
            Workspace migrations, expert cloud consulting, and 24/7 local
            support for businesses.
          </p>

          {/* Action Buttons */}
          <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
          <div className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto">
            <a href="https://wa.me/+9779815111199" className="w-full sm:w-auto ">
              <button className="bg-[#0061FF] hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-lg transition  text-center w-full sm:w-auto text-sm">
                View Plans
              </button>
            </a>
            <button
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a quotation"
              className="bg-white/40 hover:bg-white/60 active:bg-white/80 text-gray-800 font-semibold px-7 py-3 rounded-lg border border-gray-300 transition text-center w-full sm:w-auto text-sm"
            >
              Get a quotation
            </button>
            {/* <a href="#all-products">
              <button className="bg-white/40 hover:bg-white/60 active:bg-white/80 text-gray-800 font-semibold px-7 py-3.5 rounded-lg border border-gray-300 transition text-center w-full sm:w-auto text-sm flex items-center justify-center gap-2">
                View Plans
                <svg
                  className="w-3.5 h-3.5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </a> */}
          </div>

          {/* Bottom Products Row */}
          <div className="pt-6 space-y-3 w-full">
            <p className=" uppercase font-bold tracking-wider text-gray-700">
              All of our Google Products
            </p>
            <div className="flex items-center">
              {productIcons.map((icon, idx) => (
                <Link href={icon.link} key={idx} passHref>
                  <div
                    style={{
                      transform:
                        idx !== 0 ? `translateX(-${idx * 20}px)` : undefined,
                    }}
                    className="size-14 md:size-16 overflow-hidden rounded-full bg-white  flex items-center justify-center hover:scale-110 transition cursor-pointer"
                  >
                    <Image
                      src={icon.icon}
                      alt={icon.name}
                      width={61}
                      height={61}
                      className="object-contain"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Right Side: Dashboard Mockup Column */}
        <div className="lg:col-span-6 relative w-full hidden lg:flex">
          <div className="absolute inset-0 w-full h-full flex items-center justify-center">
            <GAnimated />
          </div>
        </div>
      </div>
    </section>
  );
}
