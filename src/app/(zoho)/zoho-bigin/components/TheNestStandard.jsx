import React from 'react';

export default function AiFeatureSection() {
  return (
    <section className="relative w-full container mx-auto my-8 overflow-hidden rounded-[40px] bg-linear-to-b from-[#117C4E] to-[#0A4B30] text-white px-6 py-16 md:py-24 text-center">
      
      {/* Subtle top light ray/radial glow effect matching image_b201a5.jpg */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* Header Content */}
      <div className="relative z-10 max-w-3xl mx-auto space-y-6 px-2">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight flex items-center justify-center gap-2 text-white!">
          Meaningful AI. Right where you need it.
          <span className="text-white animate-pulse text-2xl md:text-4xl">✨</span>
        </h2>
        
        <p className="text-base md:text-xl text-white font-light leading-relaxed max-w-2xl mx-auto">
          Bigin includes a built-in intelligence layer — powered by Zia — that helps your team 
          write better, catch up faster, and let the repetitive work run itself.
        </p>

        {/* Tab Switcher Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button className="bg-[#0B4029]/60 hover:bg-[#0B4029]/90 border border-white/10 text-sm font-medium px-5 py-2.5 rounded-full flex items-center gap-2 transition backdrop-blur-sm">
            <span className="text-xs border border-white/40 rounded-full w-4 h-4 flex items-center justify-center">+</span> 
            AI Agents
          </button>
          <button className="bg-[#0B4029]/60 hover:bg-[#0B4029]/90 border border-white/10 text-sm font-medium px-5 py-2.5 rounded-full flex items-center gap-2 transition backdrop-blur-sm">
            <span className="text-xs border border-white/40 rounded-full w-4 h-4 flex items-center justify-center">+</span> 
            MCP Connection
          </button>
          <button className="bg-white text-[#0A4B30] text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg transition">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-[#0A4B30]"></span>
            Assistive AI
          </button>
        </div>
      </div>

      {/* Main Interactive Dashboard Module Mockup */}
      <div className="relative z-10 mt-16 max-w-4xl mx-auto bg-linear-to-br from-[#0B251A] to-[#0A2030] rounded-3xl p-6 md:p-10 border border-white/10 text-left shadow-2xl overflow-hidden min-h-[520px] md:min-h-[580px]">
        
        {/* Sub-navigation link / header inside mock */}
        <div className="border-b border-emerald-900/40 pb-4 mb-6">
          <span className="text-sm font-bold text-white border-b-2 border-emerald-500 pb-4 tracking-wide cursor-pointer">
            AI for Emails
          </span>
        </div>

        {/* Informative text body */}
        <p className="text-lg md:text-xl text-gray-300 font-normal leading-relaxed max-w-xl mb-10">
          Zia can summarize email threads, proofread your drafts, or even generate the entire email for you!
        </p>

        {/* Composite App Mockups Layout Wrapper */}
        <div className="relative w-full h-auto min-h-[340px]">
          
          {/* Base App Box Layer: The Email Composer UI */}
          <div className="bg-[#122A22]/90 border border-white/10 rounded-xl w-full md:w-[90%] p-4 shadow-inner space-y-4 text-xs text-gray-400 opacity-90">
            {/* Header row of email compose tool */}
            <div className="flex items-center justify-between border-b border-emerald-900/30 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gray-600 flex items-center justify-center text-[10px] text-white">👤</span>
                <span className="text-gray-300">amelia.burrows@zylker.com</span>
                <span>▾</span>
                <span className="text-gray-600">•••</span>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="text-gray-400">Choose Template</span>
                <span>✉</span>
                <span>✕</span>
              </div>
            </div>

            {/* Recipient inputs */}
            <div className="flex items-center gap-2 border-b border-emerald-900/20 pb-2">
              <span className="w-8 text-right text-gray-500">To *</span>
              <span className="bg-[#1E3A30] text-emerald-200 px-2 py-0.5 rounded border border-emerald-700/50 flex items-center gap-1">
                terrel.scaddon@amazingcompany.com <span className="text-gray-400 cursor-pointer text-[10px]">✕</span>
              </span>
            </div>

            <div className="flex items-center gap-2 border-b border-emerald-900/20 pb-2">
              <span className="w-8 text-right text-gray-500">Subject *</span>
              <div className="h-3 w-1/3 bg-transparent"></div>
            </div>

            {/* Simulated Tiny Editor Toolbar */}
            <div className="flex items-center gap-4 text-gray-500 border-b border-emerald-900/20 pb-2 pt-1 overflow-x-auto whitespace-nowrap">
              <span>B</span> <span>I</span> <span>U</span> <span>🔗</span> <span>🎨</span>
              <span className="text-gray-600">|</span>
              <span>Lato ▾</span>
              <span>14px ▾</span>
              <span className="text-gray-600">|</span>
              <span>A ▾</span> <span>≣ ▾</span> <span>:= ▾</span>
            </div>
            
            {/* Empty Editor Space */}
            <div className="h-28"></div>
          </div>

          {/* Foreground Popover Floating Card Layer: Zia Writing Assistant */}
          <div className="absolute top-10 right-0 left-0 mx-auto md:left-auto md:right-4 w-[95%] sm:w-[420px] bg-white rounded-2xl shadow-2xl border border-blue-100 text-gray-800 p-4 space-y-4 animate-fade-in-up z-20">
            
            {/* Popover Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="bg-linear-to-r from-cyan-400 to-blue-500 text-white font-black px-1.5 py-0.5 rounded text-[10px]">Zia</span>
                <h4 className="font-bold text-sm text-gray-900">Writing Assistant</h4>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <span>🌐 ▾</span>
                <span>⚙</span>
                <span>✕</span>
              </div>
            </div>

            {/* User prompt message bubble */}
            <div className="flex items-start gap-2.5">
              <div className="w-6 h-6 rounded-full bg-linear-to-tr from-pink-400 to-indigo-500 overflow-hidden flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80"
                  alt="User avatar"
                  title="User avatar"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#0091FF] text-white text-xs px-3 py-2 rounded-2xl rounded-tl-none font-medium flex-1 shadow-sm">
                Hi! Can you help me write a follow-up email?
              </div>
            </div>

            {/* Generated AI Answer Container card */}
            <div className="bg-[#F4F9FC] border border-blue-100/70 rounded-xl p-3.5 space-y-3">
              <p className="text-[11px] font-bold text-slate-800 border-b border-blue-100/50 pb-1.5">
                Subject: Request for Demo Email for New Product
              </p>
              
              <div className="space-y-2 text-[11px] text-slate-600 leading-relaxed">
                <p className="font-semibold text-slate-700">Hi [Recipient's Name],</p>
                <div className="h-1.5 bg-slate-200/80 rounded w-full"></div>
                <div className="h-1.5 bg-slate-200/80 rounded w-[90%]"></div>
                <div className="h-1.5 bg-slate-200/80 rounded w-[40%]"></div>
              </div>

              {/* Action row at bottom of text container */}
              <div className="flex items-center justify-between pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded font-semibold text-[11px] flex items-center gap-1 transition">
                    Insert <span>▾</span>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 p-1">🔄</button>
                  <button className="text-gray-400 hover:text-gray-600 p-1">✏️</button>
                </div>
                <div className="flex gap-2 text-gray-400">
                  <button className="hover:text-blue-500">👍</button>
                  <button className="hover:text-red-500">👎</button>
                </div>
              </div>
            </div>

            {/* Small Footer input bar suggestion */}
            <div className="border border-slate-200 rounded-lg p-2 text-[10px] text-slate-400 flex items-center justify-between bg-slate-50">
              <span>Ask Zia to draft an email or help with related queries...</span>
            </div>
          </div>

          {/* Visual embellishments: Floating sparkle particles matching image_b201a5.jpg */}
          <span className="absolute right-[440px] top-28 hidden xl:inline text-cyan-300 text-2xl opacity-75 animate-bounce">✦</span>
          <span className="absolute right-[410px] top-36 hidden xl:inline text-cyan-200 text-sm opacity-50">✦</span>
          <span className="absolute left-[360px] bottom-6 hidden lg:inline text-emerald-300 text-2xl opacity-70">✦</span>
          <span className="absolute left-[390px] bottom-1 hidden lg:inline text-emerald-200 text-base opacity-40">✦</span>

        </div>
      </div>
    </section>
  );
}