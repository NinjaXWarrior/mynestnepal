import React from 'react';

export default function ServicesGrid() {
  return (
    <section className="w-full  py-16 px-4 md:py-24 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Centered Top Header Block */}
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <span className="bg-[#0066FF] text-white text-xs font-semibold px-4 py-1.5 rounded-full tracking-wide shadow-sm">
            Our Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-400 opacity-40">
            What Services do we provide?
          </h2>
        </div>

        {/* Dynamic Multi-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Card 1: Zoho Bigin (Deep Emerald Green Theme) */}
          <div className="bg-[#124E3F] rounded-[32px] pt-8 px-6 md:px-8 flex flex-col justify-between overflow-hidden border border-emerald-800/40 min-h-[560px]">
            <div className="space-y-4 mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-white">Zoho Bigin</h3>
              <p className="text-sm text-emerald-100/80 leading-relaxed font-normal">
                You won't have to deal with dangerous websites, fake shops, and phishing links — 
                NordVPN helps block them in real time before you enter your password or lose money.
              </p>
            </div>
            
            {/* Mock Pipeline Dashboard View */}
            <div className="bg-[#182730] text-slate-300 rounded-t-2xl p-4 shadow-2xl border-t border-x border-slate-700/50 flex text-[10px] gap-3 h-64 translate-y-1 w-[105%] mx-auto">
              {/* Sidebar navigation */}
              <div className="w-1/4 border-r border-slate-800 pr-1.5 space-y-2 text-[8px] text-slate-500 shrink-0">
                <div className="bg-[#00A878] h-3.5 rounded px-1 text-white font-bold flex items-center justify-center text-[7px]">Bigin</div>
                <div className="h-2 bg-slate-700 rounded w-full"></div>
                <div className="h-2 bg-slate-800 rounded w-4/5"></div>
                <div className="h-2 bg-slate-800 rounded w-5/6"></div>
              </div>
              {/* Main Content Area */}
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-center bg-[#1E313D] p-1.5 rounded-lg border border-slate-700/40">
                  <span className="font-semibold text-white">Sales Pipeline</span>
                  <span className="text-[8px] text-slate-400">All Deals ▼</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-[#243B49] p-2 rounded-lg border border-slate-700/30 space-y-1">
                    <p className="font-medium text-white text-[9px]">New Deals</p>
                    <p className="text-emerald-400 font-bold">$ 12,577.00</p>
                    <div className="h-1 bg-slate-700 rounded-full w-2/3 mt-1"></div>
                  </div>
                  <div className="bg-[#243B49] p-2 rounded-lg border border-slate-700/30 space-y-1">
                    <p className="font-medium text-white text-[9px]">Digital Camera</p>
                    <p className="text-emerald-400 font-bold">$ 2,700.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Zepto Mail (Deep Indigo/Violet Theme) */}
          <div className="bg-[#1E2563] rounded-[32px] pt-8 px-6 md:px-8 flex flex-col justify-between overflow-hidden border border-indigo-900/40 min-h-[560px]">
            <div className="space-y-4 mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-white">Zepto Mail</h3>
              <p className="text-sm text-indigo-100/80 leading-relaxed font-normal">
                NordVPN helps protect your devices from viruses and other malware by scanning your 
                downloading files. No reactive cleanup, damage, or heavy software slowing you down.
              </p>
            </div>
            
            {/* Mock Transactional Mail Analytics View */}
            <div className="bg-[#0B0D1B] text-slate-300 rounded-t-2xl p-5 shadow-2xl border-t border-x border-slate-900 flex flex-col gap-4 h-64 translate-y-1 w-[105%] mx-auto text-[10px]">
              <div className="border-b border-slate-900 pb-2 flex justify-between items-center">
                <span className="font-bold text-slate-400">Dashboard</span>
                <span className="text-slate-600 text-[8px]">Email Count</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#13172D] p-2 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[8px] block">Sent</span>
                  <span className="text-indigo-400 font-bold text-xs">92887</span>
                </div>
                <div className="bg-[#13172D] p-2 rounded-lg border border-slate-800/80">
                  <span className="text-slate-500 text-[8px] block">Delivered</span>
                  <span className="text-emerald-400 font-bold text-xs">91958</span>
                </div>
              </div>
              {/* Fake Graph Lines wrapper */}
              <div className="flex-1 bg-[#101324] rounded-lg border border-slate-900/60 p-2 flex flex-col justify-between">
                <span className="text-slate-600 text-[8px]">Mail analysis</span>
                <div className="h-12 w-full flex items-end justify-between gap-1 pt-1 opacity-80">
                  <div className="w-full bg-gradient-to-t from-indigo-500/20 to-indigo-500 h-[60%] rounded-t-sm"></div>
                  <div className="w-full bg-gradient-to-t from-emerald-500/20 to-emerald-500 h-[85%] rounded-t-sm"></div>
                  <div className="w-full bg-gradient-to-t from-indigo-500/20 to-indigo-500 h-[45%] rounded-t-sm"></div>
                  <div className="w-full bg-gradient-to-t from-purple-500/20 to-purple-500 h-[70%] rounded-t-sm"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Zoho CRM (Clean Soft Ice Gradient Theme) */}
          <div className="bg-gradient-to-b from-[#E3EDF7] to-[#E2E6F2] text-[#0F172A] rounded-[32px] pt-8 px-6 md:px-8 flex flex-col justify-between overflow-hidden border border-slate-200 min-h-[560px] md:col-span-2 lg:col-span-1">
            <div className="space-y-4 mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">Zoho CRM</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                You don't have to worry about online tracking and intrusive ads — NordVPN helps block 
                them automatically so that websites can't gather extensive personal information about you.
              </p>
            </div>
            
            {/* Mock Complex CRM Dashboard View */}
            <div className="bg-white text-slate-800 rounded-t-2xl p-4 shadow-2xl border-t border-x border-slate-200/60 flex text-[10px] gap-3 h-64 translate-y-1 w-[105%] mx-auto">
              {/* Dark sidebar layout pane inside CRM */}
              <div className="w-1/3 bg-[#192534] rounded-tl-xl m-[-16px] mr-1 p-3 text-slate-400 space-y-2.5 text-[8px] shrink-0">
                <div className="bg-blue-600 text-white rounded p-1 font-bold text-[7px] text-center">Zoho CRM</div>
                <div className="space-y-1">
                  <div className="h-2 bg-slate-700/60 rounded w-full"></div>
                  <div className="h-2 bg-slate-700/30 rounded w-5/6"></div>
                  <div className="h-2 bg-slate-700/30 rounded w-2/3"></div>
                </div>
              </div>
              {/* White data parameters side inside CRM */}
              <div className="flex-1 space-y-2 pt-1 text-[9px]">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                  <span className="font-bold text-slate-800">Agreements</span>
                  <span className="text-[7px] bg-slate-100 text-slate-500 px-1 py-0.2 rounded">Filters</span>
                </div>
                <div className="space-y-1">
                  <div className="bg-slate-50 border border-slate-100 p-1.5 rounded flex justify-between items-center">
                    <span className="text-slate-700 truncate font-medium">All Agreements</span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-1.5 rounded flex justify-between items-center opacity-60">
                    <span className="text-slate-700 truncate">My Agreements</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-1.5 rounded flex justify-between items-center opacity-60">
                    <span className="text-slate-700 truncate">Touch Records</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
}