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
      <div className="max-w-4xl relative mx-auto text-center space-y-6 mb-12">
        <h2 className='text-[#0067FF]!'>
          Teams that work together, win together
        </h2>
        
        <p className="text-sm md:text-base text-[#4B5563] font-normal leading-relaxed max-w-3xl mx-auto px-2">
          Multiple Teams Come Together With Sales To Close Deals. With Zoho CRM For Everyone, You Can Build Unique, 
          Collaborative Spaces For Each Team — All With Some AI Assistance, Of Course. Start Winning More, Together.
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
      <div className="w-full bg-white/70 backdrop-blur-md rounded-2xl p-4 md:p-6 shadow-2xl border border-white/60 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Mockup Left Side Panel: Drag & Drop Card Upload (4 Columns) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-100 p-6 flex flex-col items-center justify-center text-center relative min-h-[380px]">
            
            {/* Top Zia Brand Accent Tag */}
            <div className="absolute top-4 left-4 border border-rose-200 rounded-lg p-1.5 flex items-center justify-center bg-rose-50/50">
              <span className="text-rose-500 font-black text-xs tracking-tighter">Zia✨</span>
            </div>

            {/* Simulated Drag & Drop Target Dropzone Frame */}
            <div className="w-full border border-dashed border-slate-200 rounded-xl py-4 px-2 mb-4 text-slate-400 text-[11px] flex flex-col items-center gap-1">
              <span>📤</span>
              <span>Drag and drop files here to upload.</span>
            </div>

            {/* Profile Card Mock 1 (Jane Doe) */}
            <div className="bg-white border border-slate-200 shadow-md rounded-2xl p-5 w-full max-w-[240px] flex flex-col items-center text-center space-y-3 relative">
              {/* Card Header Curved Aspect background shape */}
              <div className="absolute top-0 inset-x-0 h-16 bg-[#B9E9DA] rounded-t-2xl opacity-60 z-0 clip-path-curve"></div>
              
              {/* Profile image placeholder */}
              <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden shadow-sm bg-slate-100 relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80" 
                  alt="Jane Doe" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative z-10 space-y-1 w-full">
                <h4 className="font-bold text-sm text-slate-800">Jane Doe</h4>
                <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-md inline-block">
                  Product Marketer
                </span>
              </div>

              {/* Mini details table rows */}
              <div className="w-full text-[10px] text-slate-500 space-y-1.5 pt-2 border-t border-slate-50 text-left">
                <div className="flex justify-between"><span className="text-slate-400">ID No</span> <span className="font-medium text-slate-700">1234</span></div>
                <div className="flex justify-between truncate"><span className="text-slate-400">E-mail</span> <span className="font-medium text-slate-700 truncate">hello@reallygreatsite.com</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Emergency Contact</span> <span className="font-medium text-slate-700">+123-456-7890</span></div>
              </div>
            </div>

            {/* Visual bottom curvature element loop vector icon element */}
            <div className="absolute bottom-4 right-8 text-slate-300 text-xl hidden lg:block transform rotate-45">
              ➔
            </div>
          </div>

          {/* Mockup Right Side Panel: Interface Editor Layout (7 Columns) */}
          <div className="lg:col-span-7 bg-[#111C24] text-slate-300 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between min-h-[440px]">
            
            {/* Dark Editor Title Toolbar Header */}
            <div className="bg-[#1A2630] px-4 py-2 flex items-center justify-between border-b border-slate-800 text-[10px]">
              <div className="flex items-center gap-2">
                <span className="text-blue-400 font-bold text-sm">C▾</span>
                <span className="text-slate-400">Untitled-1</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <span>🔄</span>
                <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">100%</span>
                <span>🔲</span>
                <button className="bg-blue-600 text-white px-2 py-0.5 rounded font-semibold text-[9px]">Save</button>
                <button className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-[9px]">Close</button>
              </div>
            </div>

            {/* Split Editor Interior Area */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 text-[11px]">
              
              {/* Inner Column Left: Settings Form Parameters Panel (5 Columns) */}
              <div className="md:col-span-5 bg-[#16212A] border-r border-slate-800 p-4 space-y-4">
                
                {/* Section Toggle */}
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1.5">Card</span>
                  <div className="bg-[#1E2B37] rounded-md p-0.5 flex gap-1 w-28 text-center text-[10px]">
                    <span className="bg-[#2B3B4C] text-white px-2 py-0.5 rounded flex-1 font-semibold cursor-pointer">Normal</span>
                    <span className="text-slate-400 px-2 py-0.5 flex-1 cursor-pointer hover:text-white">Hover</span>
                  </div>
                </div>

                {/* Background Setup Fields */}
                <div className="space-y-1.5">
                  <label className="text-slate-400 block text-[10px]">Background</label>
                  <div className="flex items-center justify-between bg-[#1E2B37] rounded px-2 py-1 border border-slate-700">
                    <span className="text-slate-200">#FFFFFF</span>
                    <span className="text-slate-500">100%</span>
                    <span className="w-3 h-3 bg-white border border-slate-600 rounded-sm"></span>
                  </div>
                  <div className="flex gap-4 text-slate-500 text-[10px] pt-0.5">
                    <label className="flex items-center gap-1"><input type="checkbox" disabled /> Image</label>
                    <label className="flex items-center gap-1"><input type="checkbox" disabled /> Gradient</label>
                  </div>
                </div>

                {/* Border Parameters Mock Field */}
                <div className="space-y-1.5 pt-1 border-t border-slate-800/60">
                  <div className="flex justify-between text-slate-400 text-[10px]">
                    <span>Border</span>
                    <span>1 px</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-1/4"></div>
                  </div>
                  <div className="flex items-center justify-between bg-[#1E2B37] rounded px-2 py-1 border border-slate-700 mt-1">
                    <span className="text-slate-400">#DBDBDB</span>
                    <span className="text-slate-500">100%</span>
                    <span className="w-3 h-3 bg-slate-300 rounded-sm"></span>
                  </div>
                </div>

                {/* Extra Parameter Options Checkboxes */}
                <div className="space-y-1.5 text-[10px] text-slate-400 pt-1">
                  <div className="flex justify-between items-center"><span>Shadow</span> <input type="checkbox" readOnly checked /></div>
                  <div className="flex justify-between items-center"><span>Padding</span> <input type="checkbox" disabled /></div>
                </div>
              </div>

              {/* Inner Column Right: Card Rendering Live Preview Stage Canvas (7 Columns) */}
              <div className="md:col-span-7 bg-[#212E3A] p-6 flex flex-col items-center justify-center relative bg-[radial-gradient(#2d3d4d_1px,transparent_1px)] [background-size:12px_12px]">
                
                {/* Profile Card Mock 2 (Amelia Brown) */}
                <div className="bg-white border border-slate-100 shadow-xl rounded-2xl p-5 w-full max-w-[210px] flex flex-col items-center text-center space-y-3 relative transform translate-y-2">
                  <div className="absolute top-0 inset-x-0 h-14 bg-[#B9E9DA] rounded-t-2xl opacity-60 z-0 clip-path-curve"></div>
                  
                  <div className="w-14 h-14 rounded-full border-2 border-white overflow-hidden shadow-sm bg-slate-100 relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" 
                      alt="Amelia Brown" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="relative z-10 space-y-0.5 w-full">
                    <h4 className="font-bold text-xs text-slate-800">Amelia Brown</h4>
                    <span className="bg-yellow-100 text-yellow-800 text-[8px] font-bold px-1.5 py-0.2 rounded inline-block">
                      Developer
                    </span>
                  </div>

                  <div className="w-full text-[8px] text-slate-500 space-y-1 pt-1.5 border-t border-slate-100 text-left">
                    <div className="flex justify-between"><span className="text-slate-400">ID No</span> <span className="font-medium text-slate-700">9870</span></div>
                    <div className="flex justify-between truncate"><span className="text-slate-400">E-mail</span> <span className="font-medium text-slate-700 truncate">amelia.brown@zylker.com</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Emergency Contact</span> <span className="font-medium text-slate-700">+ 98765432</span></div>
                  </div>
                </div>

                {/* Simulated Mouse Cursor Pointer dragging element */}
                <div className="absolute top-[55%] right-10 text-slate-900 text-lg pointer-events-none drop-shadow">
                  ↗
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}