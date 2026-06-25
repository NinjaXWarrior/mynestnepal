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
              Track Every Deal with a Clear Visual Pipeline
            </h3>
            <p className="text-[#A3D9C9] text-base md:text-xl leading-relaxed">
              Set up structured visual funnels to map your sales process, dragging deals through custom stages with complete clarity.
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
              Centralize Customer Conversations Across Every Channel
            </h3>
            <p className=" text-base md:text-xl leading-relaxed">
              Integrate your business calls, emails, social media, and WhatsApp into a single dashboard to prevent messy sales chaos.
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