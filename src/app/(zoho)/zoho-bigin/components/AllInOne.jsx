import Image from 'next/image';
import React from 'react';

export default function AllInOne() {
  return (
    <section className="bg-linear-to-r from-[#FFE0AA] to-[#FFEDCD] text-[#1e1e1e]  px-6 py-12 md:py-20 lg:px-16 rounded-3xl container mx-auto my-4 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-6 space-y-6 max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0f172a] leading-tight">
            All your customer information in one place
          </h2>
          <p className="text-lg md:text-xl text-[#334155] leading-relaxed">
            Stop digging through spreadsheets for customer info. Bigin gives you a 
            360° view so you can track every conversation, plan follow-ups, and stay 
            on top of everything in one place.
          </p>
        </div>

        {/* Right Column: Interactive Dashboard Mockup */}
        <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-4 relative">
          
         <Image
            src="/revamp/zoho/screens.webp"
            alt="Bigin CRM Dashboard Mockup"
            width={800}
            height={500}
            className="col-span-12  object-cover object-center"
            priority
          />
        </div>

      </div>
    </section>
  );
}