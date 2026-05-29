import React from 'react';

export default function Solutions() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#ffefd6] via-[#fffbf4] to-white py-10! px-6 sm:px-12 md:py-24 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 md:flex-row md:gap-8">
        
        {/* Left Side: Content Box */}
        <div className="flex flex-1 flex-col items-start text-left max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#2a1b15] sm:text-4xl md:text-[42px] leading-tight mb-4">
            Your privacy matters
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#5c4d46] mb-8 font-normal">
            Copilot safeguards your privacy, data, and security while remembering details that 
            matter to you. And, you can manage your Copilot experience and set preferences 
            anytime in your Copilot Privacy settings.
          </p>
          <button className="rounded-full bg-[#f3c27a] hover:bg-[#eab35e] text-[#2a1b15] font-semibold px-7 py-2.5 text-sm transition-colors duration-200 shadow-sm">
            Learn more
          </button>
        </div>

        {/* Right Side: Shield Icon Container */}
        <div className="relative flex-1 items-center justify-center w-full md:w-auto hidden md:flex">
          {/* Decorative soft glow behind the shield */}
          <div className="absolute w-72 h-72 bg-blue-400/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
          
          <img 
            src="/revamp/microsoft/shield.webp" 
            alt="Privacy Shield" 
            className="w-full  object-contain drop-shadow-xl select-none"
          />
        </div>

      </div>
    </section>
  );
}