import React from 'react';
import Image from 'next/image';

export default function ZiaAgentsSection() {
  return (
    <section className="w-full bg-[#FCF5E9] py-16 px-4 md:py-24 md:px-8 flex flex-col items-center justify-center font-sans">
      
      {/* --- Header / Content Container --- */}
      <div className="max-w-3xl w-full text-center mb-12 md:mb-16 flex flex-col items-center">
        
        {/* Icon & Title */}
        <div className="mb-6">
          {/* Custom SVG replicating the gradient star/sparkle icon */}
        
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            <span className="w-10 h-10 lg:size-12  inline-flex">
         <Image 
                src="/revamp/zoho/ai.png" // Replace with your actual icon file name

                alt="Zia Agents Icon"
                width={35}
                height={35}
                className="object-contain translate-y-2"
              />
          </span>  Supercharge your sales with Zia Agents
          </h2>
        </div>

        {/* Description */}
        <p className="text-base md:text-lg text-gray-700 max-w-2xl font-medium leading-relaxed mb-6">
          Harness the power of a multi-agent platform that delivers the best of 
          artificial intelligence and human experience.
        </p>

        {/* CTA Link */}
        <a 
          href="#talk-to-sales" 
          className="group inline-flex items-center gap-2 text-blue-600 font-semibold text-base hover:text-blue-700 transition-colors duration-200"
        >
          Talk to Sales
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">
            &rarr;
          </span>
        </a>
      </div>

      {/* --- Dashboard Wrapper & Backdrop Glow --- */}
      <div className="relative w-full max-w-5xl mx-auto px-2 sm:px-6">
        
        {/* Decorative Ambient Background Glow matching the image */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-300 via-purple-200 to-pink-200 opacity-60 rounded-2xl md:rounded-3xl blur-xl pointer-events-none transform scale-[0.98]" />

        {/* The Single Image Dashboard Container */}
        <div className="">
          <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-white shadow-inner">
            <Image
              src="/revamp/zoho/dashboard.webp" // Replace with your actual dashboard file name
              alt="Zia Agents Sales Coach Dashboard Preview"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 1024px"
              priority
              className="object-cover object-top select-none"
            />
          </div>
        </div>

      </div>

    </section>
  );
}