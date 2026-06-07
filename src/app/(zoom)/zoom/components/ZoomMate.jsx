"use client"
import Image from 'next/image';
import React from 'react';

export default function ZoomMate() {
  return (
    <section className="bg-white py-12 px-6 md:py-16 md:px-16 lg:px-24 select-none">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center text-center">
        
        {/* Top AI Sparkle Icon Element */}
        <div className="mb-4 flex items-center justify-center">
          <Image
          src="/revamp/zoom/twinkle.svg"
          alt='google gemini ai'
          width={40}
          height={40}
          />
        </div>

        {/* Section Heading Title */}
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0E1114] tracking-tight leading-tight max-w-2xl">
          Meet ZoomMate, your AI teammate
        </h2>

        {/* Supporting Subtitle Description */}
        <p className="mt-4 text-[#525A65] text-sm md:text-[16px] font-normal leading-relaxed max-w-2xl">
          ZoomMate analyzes, learns, and acts on your conversations to complete your work.
        </p>

        {/* Primary Interactive CTA Trigger */}
        <div className="mt-6">
          <button className="px-6 py-2.5 bg-[#005CFF] text-white rounded-xl text-sm font-semibold hover:bg-[#004BD6] transition-all duration-300 ease-in-out shadow-sm tracking-wide">
            Buy now
          </button>
        </div>

        {/* Video Player Display Presentation Layer */}
        <div className="mt-14 w-full max-w-[700px] aspect-[16/10] md:aspect-[16/9] rounded-3xl overflow-hidden shadow-md border border-[#F0F4F9] bg-gradient-to-tr from-[#E3EDFA] via-[#F4EBF7] to-[#FBECEE] relative group">
          <video
            className="w-full h-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            src="https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41740-large.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          
          {/* Subtle Bottom Right Corner UI Decorator Component */}
          <div className="absolute bottom-4 right-5 flex space-x-0.5 opacity-40 pointer-events-none">
            <span className="w-1 h-3.5 bg-[#131619] rounded-full"></span>
            <span className="w-1 h-3.5 bg-[#131619] rounded-full"></span>
          </div>
        </div>

      </div>
    </section>
  );
}