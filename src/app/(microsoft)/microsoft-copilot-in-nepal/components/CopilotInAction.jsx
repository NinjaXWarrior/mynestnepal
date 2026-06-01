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

        {/* Main Glassmorphism Container */}
        <div className="w-full bg-gradient-to-b from-sky-100/90 to-sky-50/80 backdrop-blur-md rounded-3xl p-6 md:p-10  border border-white/20 flex flex-col gap-6">
          
          {/* Top text content simulating summarized insight */}
          <div className="text-slate-700 text-sm md:text-base leading-relaxed border-b border-sky-200/60 pb-6">
            <p className="opacity-80">
              ...enterprise adoption and seasonal demand. Operational efficiency initiatives improved margins, 
              and customer satisfaction reached a new high. The team exceeded targets across key segments, 
              setting a solid foundation for continued momentum in Q1.
            </p>
          </div>

          {/* Prompt Question */}
          <p className="text-slate-800 font-medium text-sm md:text-base">
            Would you like to open any of these documents, view dashboards, or follow up with stakeholders?
          </p>

          {/* Simulated App Links / Placeholders */}
          <div className="flex flex-col gap-3">
            
            {/* PowerPoint Item */}
            <div className="w-full bg-white/70 hover:bg-white/95 transition-colors duration-200 rounded-xl p-4 flex items-center gap-4 border border-white/40 shadow-sm">
              <div className="w-8 h-8 flex-shrink-0 bg-[#D24726] rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
                P
              </div>
              <div className="flex flex-col gap-1.5 w-full max-w-[200px]">
                <div className="h-2 bg-slate-300 rounded-full w-full"></div>
                <div className="h-2 bg-slate-200 rounded-full w-2/3"></div>
              </div>
            </div>

            {/* Teams Item */}
            <div className="w-full bg-white/70 hover:bg-white/95 transition-colors duration-200 rounded-xl p-4 flex items-center gap-4 border border-white/40 shadow-sm">
              <div className="w-8 h-8 flex-shrink-0 bg-[#4B53BC] rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
                T
              </div>
              <div className="flex flex-col gap-1.5 w-full max-w-[200px]">
                <div className="h-2 bg-slate-300 rounded-full w-full"></div>
                <div className="h-2 bg-slate-200 rounded-full w-1/2"></div>
              </div>
            </div>

            {/* Word Item */}
            <div className="w-full bg-white/70 hover:bg-white/95 transition-colors duration-200 rounded-xl p-4 flex items-center gap-4 border border-white/40 shadow-sm">
              <div className="w-8 h-8 flex-shrink-0 bg-[#2B579A] rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
                W
              </div>
              <div className="flex flex-col gap-1.5 w-full max-w-[200px]">
                <div className="h-2 bg-slate-300 rounded-full w-5/6"></div>
                <div className="h-2 bg-slate-200 rounded-full w-1/3"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Disclaimer immediately under the card */}
        <p className="text-xs md:text-lg text-slate-400 mt-4 text-center tracking-wide font-medium">
          Simulated experience. Actual product performance may vary.
        </p>

        {/* Bottom Detailed Promo Text */}
        <p className="mt-12 max-w-7xl text-center text-sm md:text-xl text-slate-700 font-normal leading-relaxed px-4">
          Supercharge productivity, streamline tasks, and uncover insights in seconds with secure AI chat powered by Work IQ. 
          It works across Microsoft apps and gives everyone access to agents—all in the flow of work.
        </p>


      </div>
    </section>
  );
}