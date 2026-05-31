import Image from 'next/image';
import React from 'react';

export default function FeatureCards() {
  return (
    <section className="w-full container mx-auto lg:px-0 py-12 md:py-16 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Left Card: Dark Green Pipeline Card */}
        <div className="bg-[#146A4A] text-white rounded-[32px] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative min-h-[580px]">
          <div className=" mb-8 z-10">
            <h3 className="text-[28px]!  font-semibold tracking-tight mb-4 leading-tight">
              Never lose track of where a deal stands
            </h3>
            <p className="text-[#A3D9C9] text-base md:text-xl leading-relaxed">
              Remember tracking deals on a whiteboard? Bigin does that, without the markers. One visual pipeline for every part of your business.
            </p>
          </div>

          {/* Interface Mockup Window */}
          <div className="pt-4">
           <Image
                src="/revamp/zoho/pipeline.webp"
                alt="Bigin CRM Pipeline Mockup"
                width={800}
                height={500}
                className="col-span-12  absolute -bottom-5  object-cover object-center"
                priority
              />
          </div>
        </div>

        {/* Right Card: Cream Communication Channels Card */}
        <div className="bg-[#FEF6E0] text-gray-900 rounded-[32px] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative min-h-[580px]">
          <div className=" mb-8">
            <h3 className="text-[28px]! font-semibold  tracking-tight mb-4 leading-tight text-gray-950">
              Stay in touch across every channel, without the chaos
            </h3>
            <p className=" text-base md:text-xl leading-relaxed">
              Emails, calls, WhatsApp, social media. Bigin pulls every channel together so nothing slips through.
            </p>
          </div>

          {/* Interface Mockup Dashboard & Vertical Switcher */}
          <div className="flex items-start gap-4 mt-auto w-full relative">
            <Image

                src="/revamp/zoho/email.webp"
                alt="Bigin CRM Communication Mockup"
                width={800}
                height={500}
                className="col-span-12  object-cover object-center"
                priority
              />
          </div>

        </div>

      </div>
    </section>
  );
}