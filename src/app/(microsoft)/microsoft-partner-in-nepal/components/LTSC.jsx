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
          <div className="pt-1">
            <HoverButton
              href="https://api.whatsapp.com/send?phone=9779815111199"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0370C8] hover:bg-[#0370C8] text-white rounded-md transition-colors duration-200 text-sm md:text-base shadow-sm"
            >
                View Plans
            </HoverButton>
          </div>
        </div>

        {/* Right Floating Apps Panel */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
          <div
            className="relative w-full  bg-cover bg-center bg-no-repeat rounded-3xl  overflow-hidden flex items-center justify-center"
          >
            <Image
              src={"/revamp/microsoft/Frame 2147232669.webp"}
              alt='microsoft azure'
              height={1200}
              width={1200}
            />
          </div>
        </div>

      </div>
    </section>
  );
}