import React from 'react';

export default function HeroSection() {
  return (
    <section className="px-6 pb-6">
    <div 
      className="relative w-full   flex items-center overflow-hidden  py-24  text-white"
      style={{
        borderRadius: '30px',
        background: 'linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 95.13%, #00031D 277.14%)'
      }}
    >
      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6">
          <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium border border-white/10 tracking-wide">
            Partners
          </span>
          
          <h1 className=" tracking-tight">
            Zoom Partner in Nepal for Business Communication & Collaboration
          </h1>
          
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
            Nest Nepal is a certified Microsoft Partner based in Kathmandu, Nepal. We simplify the entire licensing and onboarding process so you can focus on growth along with genuine Microsoft products.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto">
            <button className="bg-white text-[#132864] font-semibold px-6 py-3 rounded-xl transition duration-300 hover:bg-opacity-90 shadow-lg text-center w-full sm:w-auto">
              View all our products
            </button>
            <button className="bg-transparent border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 hover:bg-white/10 hover:border-white text-center w-full sm:w-auto">
              Get a quotation
            </button>
          </div>
        </div>

        {/* Right Dashboard Graphics Column */}
        <div className="lg:col-span-6 relative w-full  select-none">
          
          <img src="/temp/temp2.png" alt="" className="scale-120"/>

        </div>
      </div>
      
      {/* Dynamic Background subtle glowing orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[10%] w-[300px] h-[300px] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />
    </div>
    </section>
  );
}