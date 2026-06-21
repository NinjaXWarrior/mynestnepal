"use client";

import HoverButton from '@/components/ui/HoverButton';
import { CheckIcon } from '@/icons/CheckIcon';
import Image from 'next/image';
import React from 'react';

// 1. Extracted JSON feature data localized above the component
const featureData = {
  "features": [
    {
      "point": "High-performance computing with virtual machines and secure cloud storage"
    },
    {
      "point": "Seamless integration with hybrid networks, databases, and AI analytics tools."
    },
    {
      "point": "Ideal for developers, scaling startups, and remote business operations."
    }
  ]
};

export default function LTSC() {
  const { features } = featureData;

  return (
    <section className="py-12 lg flex items-center justify-center">
      <div className="container w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div>
            <span className="text-[#0370C8] font-medium text-sm md:text-base tracking-wide block mb-2">
             Enterprise Cloud
            </span>
            <h2 className="">
             Microsoft Azure
            </h2>
          </div>

          <p className="text-[#0A1616] leading-relaxed text-base md:text-lg max-w-xl">
Microsoft Azure is built for organizations that need flexible cloud infrastructure to scale applications with global reach and enterprise-grade security. It is ideal for businesses that prefer a pay-as-you-go model without investing in physical hardware.          </p>

          {/* Feature Checklist (Refactored to map clean list-items inside a single container) */}
          <ul className="flex flex-col gap-2">
            {features.map((feature, index) => (
              <li
                key={index}
                className="flex gap-2 items-center text-[#0A1616] max-w-[600px] text-sm md:text-base"
              >
                <CheckIcon iconColor="#0370C8" />
                <span>{feature.point}</span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <div className="pt-2">
            <HoverButton
              href="https://api.whatsapp.com/send?phone=9779815111199"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0066CC] hover:bg-[#0066CC] text-white font-medium px-6 py-3 rounded-md transition-colors duration-200 text-sm md:text-base shadow-sm"
            >
              <span className='flex items-center justify-center gap-2'>
                Whatsapp Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24" // Matches the internal path scale
                  className="shrink-0"
                >
                  <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" />
                </svg>
              </span>
            </HoverButton>
          </div>
        </div>

        {/* Right Floating Apps Panel */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
          <div
            className="relative w-full max-w-lg aspect-[4/3] bg-cover bg-center bg-no-repeat rounded-3xl p-2 sm:p-8 overflow-hidden flex items-center justify-center"
            style={{
              backgroundImage: `url("/revamp/microsoft-partner/bg.webp")`
            }}
          >
            {/* Soft inner glow meshes */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-pink-200/30 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl pointer-events-none" />

            {/* Simulated Icon Grid layout */}
            <div className="relative w-full h-full">
              {/* OneNote (Top Left) */}
              <div className="absolute top-[12%] left-[8%] sm:top-[20%] sm:left-[10%] transform rotate-[-4deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/onenote.svg"
                  alt="Microsoft OneNote"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Word (Top Right / Center Top) */}
              <div className="absolute top-[6%] left-[36%] sm:top-[10%] sm:right-[30%] sm:left-auto transform rotate-[6deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/word.svg"
                  alt="Microsoft Word"
                  fill
                  className="object-contain"
                />
              </div>

              {/* PowerPoint (Center Left) */}
              <div className="absolute top-[38%] left-[34%] sm:top-[40%] sm:left-[35%] transform rotate-[2deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/powerpoint.svg"
                  alt="Microsoft PowerPoint"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Excel (Center Right) */}
              <div className="absolute top-[30%] right-[6%] sm:top-[35%] sm:right-[10%] transform rotate-[-5deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/excel.svg"
                  alt="Microsoft Excel"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Defender Shield (Bottom Left) */}
              <div className="absolute bottom-[2%] left-[4%] sm:bottom-[5%] sm:left-[5%] transform rotate-[8deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/defender.svg"
                  alt="Microsoft Defender"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Teams (Bottom Center) */}
              <div className="absolute bottom-[2%] left-[42%] sm:bottom-[5%] sm:left-[45%] transform rotate-[-3deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/teams.svg"
                  alt="Microsoft Teams"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Notebook / Secondary OneNote (Bottom Right) */}
              <div className="absolute bottom-[2%] right-[4%] sm:bottom-[5%] sm:right-[5%] transform rotate-[5deg] hover:scale-105 transition-transform duration-300 w-[65px] h-[65px] sm:w-[90px] sm:h-[90px]">
                <Image
                  src="/revamp/microsoft-partner/onenote.svg"
                  alt="Microsoft OneNote Alternate"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}