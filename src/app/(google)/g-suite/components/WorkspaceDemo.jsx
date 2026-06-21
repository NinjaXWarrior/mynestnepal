import React from 'react';

export default function WorkspaceDemo() {
  return (
    <section className="w-full py-12 px-4 md:px-8 flex flex-col items-center justify-center font-sans">
      {/* Header Container */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0d0f26] tracking-tight mb-4">
          See Workspace In Action
        </h2>
        <p className="text-sm md:text-base text-[#4a4e69] leading-relaxed">
          ZoomMate analyzes, learns, and acts on your conversations to complete your work.
        </p>
      </div>

      {/* Video / Demo Container */}
      <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-white  border border-white/40 group cursor-pointer">
        
        {/* Abstract Mesh Gradient Background Effect */}
        <div className="absolute inset-0 bg-white overflow-hidden">
          {/* Top Right Pink Glow */}
          <div className="absolute -top-20 -right-20 w-[60%] h-[80%] rounded-full bg-pink-300/60 blur-[80px] mix-blend-multiply filter pointer-events-none transition-transform duration-700 group-hover:scale-110" />
          
          {/* Center/Bottom Blue Glow */}
          <div className="absolute bottom-[-10%] left-[20%] w-[70%] h-[70%] rounded-full bg-blue-500/40 blur-[90px] mix-blend-multiply filter pointer-events-none transition-transform duration-700 group-hover:scale-105" />
          
          {/* Left Purple Glow */}
          <div className="absolute top-[20%] -left-10 w-[40%] h-[60%] rounded-full bg-purple-300/50 blur-[70px] mix-blend-multiply filter pointer-events-none" />
        </div>

        {/* Subtle Video Controls Placeholder (Bottom Right Pause Icon) */}
        <div className="absolute bottom-6 right-8 md:bottom-8 md:right-10 flex space-x-1 opacity-40 group-hover:opacity-70 transition-opacity duration-300">
          <div className="w-0.75 h-5 bg-black rounded-full"></div>
          <div className="w-0.75 h-5 bg-black rounded-full"></div>
        </div>

        {/* Overlay Content / Interactive State (Optional) */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/2 transition-colors duration-300">
          {/* If you wanted a play button, it would go here */}
        </div>
      </div>
    </section>
  );
}