"use client"
import Image from 'next/image';
import React from 'react';

export default function ZoomMate() {
  return (
    <section className=" py-12 max-w-screen px-6 md:py-16 md:px-16 lg:px-24 select-none">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        <div className="flex  sm:gap-2 sm:items-center">
          {/* Top AI Sparkle Icon Element */}
        <div className=" flex sm:items-center justify-center">
         
        </div>

        {/* Section Heading Title */}
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0E1114] tracking-tight leading-tight max-w-2xl">
           <Image
          src="/revamp/zoom/zoommate.svg"
          alt='google gemini ai'
          width={40}
          height={40}
          className='inline pr-2'
          /> ZoomMate - Your AI Assistant
        </h2>
        </div>

        {/* Supporting Subtitle Description */}
        <p className="mt-4 text-[#525A65] text-[16px] font-normal leading-relaxed max-w-2xl">
          Meet ZoomMate, the smart AI workplace assistant built into Zoom to summarize discussions and automate your work.
        </p>

      

        {/* Video Player Display Presentation Layer */}
        <div className="mt-14 w-full max-w-250 aspect-video rounded-3xl overflow-hidden shadow-md border border-[#F0F4F9] bg-linear-to-tr from-[#E3EDFA] via-[#F4EBF7] to-[#FBECEE] relative group">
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