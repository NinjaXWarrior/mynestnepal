import Image from 'next/image';
import React from 'react';

export default function TeamsSection() {
  return (
    <section className="w-full container mx-auto my-8 p-6 md:p-12 lg:p-16 rounded-[40px]  text-[#0F172A] font-sans relative overflow-hidden shadow-sm">

        <div className="absolute inset-0 ">
            <div className="h-full w-full relative">
                <Image
                    src="/revamp/zoho/pinkgradient.png"
                    alt="Teamwork Background"
                    layout="fill"
                    objectFit="cover"
                    className=""
                />
            </div>
        </div>
         
      
      {/* Centered Top Header Content */}
      <div className="max-w-6xl relative mx-auto text-center space-y-6 mb-12">
        <h2 className='text-[#0067FF]!'>
          Teams that work together, win together
        </h2>
        
        <p className="text-sm md:text-xl text-[#4B5563] font-normal leading-relaxed  mx-auto px-2">
          Multiple Teams Come Together With Sales To Close Deals. With Zoho CRM For Everyone, You Can Build Unique, 
          Collaborative Spaces For Each Team - All With Some AI Assistance, Of Course. Start Winning More, Together.
        </p>

        {/* Capsule Navigation Segment Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button className="bg-white text-slate-900 shadow-md shadow-indigo-100/50 text-xs md:text-sm font-bold px-5 py-2.5 rounded-full border border-slate-100 transition">
            Teamspaces
          </button>
          <button className="bg-white/40 hover:bg-white/80 text-slate-700 text-xs md:text-sm font-medium px-5 py-2.5 rounded-full border border-white/20 transition">
            Zia Module Creation
          </button>
          <button className="bg-white/40 hover:bg-white/80 text-slate-700 text-xs md:text-sm font-medium px-5 py-2.5 rounded-full border border-white/20 transition">
            Zia Custom Design
          </button>
        </div>

        {/* Inner Sub-heading Label */}
        <p className="text-sm md:text-base font-medium text-slate-800 pt-4 max-w-xl mx-auto">
          Set up a dedicated space for each team. Let teams work with the data they need and nothing else.
        </p>
      </div>

      {/* Main Complex Workspace Canvas Mockup */}
      <div className="w-full  backdrop-blur-md rounded-2xl p-4 md:p-6   border-white/60 overflow-hidden">
        <Image
          src="/revamp/zoho/board.webp"
          alt="Team Collaboration Workspace"
          width={1200}
          height={800}
          className="w-full h-auto rounded-lg object-cover object-center"
        />
      </div>
    </section>
  );
}