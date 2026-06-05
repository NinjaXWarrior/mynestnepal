"use client";
import React, { useState } from 'react';

export default function OfficeLTSCSection() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="relative  py-20 px-4 flex flex-col items-center justify-center ">
      
      {/* Decorative background glows to match the aesthetic */}
      {/* <div className="absolute top-12 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" /> */}

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
        
        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold  tracking-tight mb-4">
          See Office LTSC In Action
        </h2>

        {/* Subtitle / Description */}
        <p className="text-xs md:text-sm text-[#555a64] max-w-2xl mb-8 leading-relaxed">
          ZoomMate analyzes, learns, and acts on your conversations to complete your work.
        </p>

        {/* Call to Action Button */}
        <button className="bg-[#0052ff] hover:bg-[#0041cc] text-white text-xs md:text-sm font-medium py-2.5 px-6 rounded-lg shadow-sm hover:shadow transition-all duration-200 mb-16">
          Buy now
        </button>

        {/* Media Player Container */}
        <div className="relative w-full aspect-[16/10] max-w-4xl bg-white/40 backdrop-blur-md rounded-3xl  group overflow-hidden">
          
          {/* Glowing Animated Gradient Background (Simulating the video/demo) */}
          <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-gradient-to-tr from-[#dae4ff] via-[#cbd5ff] to-[#ffdce2]">
            <div className={`absolute inset-0 bg-gradient-to-bl from-[#ffccd5] via-[#b9c9ff] to-[#e8f0ff] opacity-70 mix-blend-multiply blur-2xl transition-transform duration-[8000ms] ease-in-out ${isPlaying ? 'animate-pulse scale-110 rotate-6' : 'scale-100'}`} />
            
            {/* Soft inner glow accents */}
            <div className="absolute top-1/4 left-1/3 w-3/5 h-1/2 bg-blue-400/40 rounded-full blur-[80px]" />
            <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 bg-pink-400/30 rounded-full blur-[90px]" />

            {/* Interactive Overlay / Play-Pause Control */}
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 w-full h-full cursor-pointer focus:outline-none"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {/* Bottom Right Control Indicator */}
              <div className="absolute bottom-6 right-6 bg-white/70 backdrop-blur-md border border-white/40 p-2.5 rounded-xl text-[#666] hover:text-black transition-colors shadow-sm group-hover:scale-105 active:scale-95 duration-200">
                {isPlaying ? (
                  /* Pause Icon (Matches image) */
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="4" y="4" width="4" height="16" rx="1" />
                    <rect x="16" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  /* Play Icon */
                  <svg className="w-3 h-3 translate-x-[1px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </div>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}