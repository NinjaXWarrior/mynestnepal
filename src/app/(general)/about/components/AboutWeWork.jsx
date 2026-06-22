"use client"
import React from 'react';
import Image from 'next/image';
import { Check, TrendingUp } from 'lucide-react';
import HoverButton from '@/components/ui/HoverButton';

export default function MissionVisionSection() {
  const points = [
    "Contrary to popular belief, Lorem Ipsum is not simply random text.",
    "Contrary to popular belief, Lorem Ipsum is not simply random text.",
    "Contrary to popular belief, Lorem Ipsum is not simply random text."
  ];

  return (
    <section className=" py-4 overflow-hidden">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 xl:gap-16 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          {/* Header tabs */}
          <div className="flex items-center space-x-4 mb-6">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
              Our Mission
            </h2>
            <span className="bg-[#AFAFAF] text-2xl size-3 rounded-full"></span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#AFAFAF]! tracking-tight">
              Our Vision
            </h2>
          </div>

          {/* Description Paragraph */}
          <p className="text-[#1A1A1A] text-[18px] leading-relaxed mb-8 ">
            Switching to UltaMail is simple. Our migration tool works with any provider 
            and securely copies all your emails and folders in just a few steps, so you can 
            keep working without interruptions. If you need help at any point, our support 
            team is ready to assist. If you need help at any point, our support team is 
            ready to assist. If you need help at any point, our support team is ready to 
            assist.
          </p>

          {/* Bullet List */}
          <ul className="space-y-2">
            {points.map((text, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-[#1A1A1A]">
                <div className="mt-1 flex-shrink-0">
                  <Check className="w-4 h-4 text-blue-600 stroke-[3]" />
                </div>
                <span className="text-gray-700 text-sm sm:text-[16px]">
                  {text}
                </span>
              </li>
            ))}
          </ul>


          <div className="mt-8 flex gap-4 flex-wrap items-center">
            <HoverButton type="button" className="bg-linear-to-tr w-full sm:w-fit from-[#1A326D] via-[#045DC3] to-[#286EF1]" onClick={() => setIsModalOpen(true)}>
              View Open Position
            </HoverButton>
              <HoverButton type="button" className="bg-[#D4E1FF] w-full sm:w-fit text-black rounded-full " onClick={() => setIsModalOpen(true)}>
              View Open Position
            </HoverButton>
          </div>
        </div>

        {/* Right Column: Visual Composition */}
        <div className="lg:col-span-6 relative overflow-visible! w-full flex items-center justify-center lg:justify-end ">
          
          <Image
            src={"/revamp/about/mission.webp"}
            width={1200}
            height={1200}
            alt='mission'
            className=''
            />

        </div>

      </div>
    </section>
  );
}