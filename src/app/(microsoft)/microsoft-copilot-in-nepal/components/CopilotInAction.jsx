import Image from 'next/image';
import React from 'react';

export default function CopilotActionSection() {
  return (
    <section className="relative min-h-screen w-full bg-[#FFF8F3] px-4 py-16 flex flex-col items-center justify-center font-sans overflow-hidden">
      
      {/* Optional: Subtle background glow to mimic the image's lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-4xl flex flex-col items-center z-10">
        
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-400 text-center mb-8 tracking-tight">
          Copilot in Action
        </h2>

        <Image
          src="/revamp/microsoft/animation.gif"
          alt="Copilot in Action"
          width={2000}
          height={2000}
          className="w-full h-auto rounded-lg  object-cover object-center"
        />
        
        {/* Disclaimer immediately under the card */}
        <p className="text-xs md:text-lg  mt-4 text-center tracking-wide font-medium">
          Simulated experience. Actual product performance may vary.
        </p>

        {/* Bottom Detailed Promo Text */}
        <p className="mt-12 max-w-7xl text-center  text-slate-700 font-normal leading-relaxed px-4">
          Supercharge productivity, streamline tasks, and uncover insights in seconds with secure AI chat powered by Work IQ. 
          It works across Microsoft apps and gives everyone access to agents—all in the flow of work.
        </p>


      </div>
    </section>
  );
}