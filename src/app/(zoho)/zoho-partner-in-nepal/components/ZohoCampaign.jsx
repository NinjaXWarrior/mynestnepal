import React from 'react';

export default function ZohoCampaignSection() {
  return (
    <section className="w-full max-w-7xl mx-auto my-8 p-6 md:p-12 lg:p-16 rounded-[40px] bg-gradient-to-br from-[#FFF8E7] via-[#FFEED1] to-[#FFF1DC] text-[#1E1E1E] font-sans relative overflow-hidden shadow-sm">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Form Setup Cards Stack (5 Columns) */}
        <div className="lg:col-span-6 xl:col-span-5 order-2 lg:order-1 space-y-4 w-full">
          
          {/* Card 1: SMS Gateway / Campaigns */}
          <div className="bg-white rounded-2xl p-5 shadow-md shadow-orange-100/30 border border-orange-50/50 flex items-center gap-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 w-24 shrink-0">
              SMS Gateway
            </span>
            <div className="flex items-center gap-2 font-semibold text-slate-800 text-sm">
              <span className="text-xl text-rose-500">📢</span>
              <span>Campaigns</span>
            </div>
          </div>

          {/* Card 2: Recipient */}
          <div className="bg-white rounded-2xl p-5 shadow-md shadow-orange-100/30 border border-orange-50/50 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 w-24 shrink-0">
              Recipient
            </span>
            <div className="space-y-2 text-left">
              <p className="text-xs text-slate-600 font-medium">
                Select the contacts to whom you are sending this SMS
              </p>
              <button className="text-xs font-semibold text-rose-500 border border-rose-200 hover:bg-rose-50/50 px-3 py-1.5 rounded-lg transition">
                Add Recipients
              </button>
            </div>
          </div>

          {/* Card 3: From */}
          <div className="bg-white rounded-2xl p-5 shadow-md shadow-orange-100/30 border border-orange-50/50 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 w-24 shrink-0">
              From
            </span>
            <div className="space-y-2 text-left">
              <p className="text-xs text-slate-600 font-medium">
                Select the sender details for messaging countries
              </p>
              <button className="text-xs font-semibold text-rose-500 border border-rose-200 hover:bg-rose-50/50 px-3 py-1.5 rounded-lg transition">
                Configure
              </button>
            </div>
          </div>

          {/* Card 4: SMS Content */}
          <div className="bg-white rounded-2xl p-5 shadow-md shadow-orange-100/30 border border-orange-50/50 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 w-24 shrink-0">
              SMS Content
            </span>
            <div className="space-y-2 text-left">
              <p className="text-xs text-slate-600 font-medium">
                Provide content for your SMS campaign and proceed
              </p>
              <button className="text-xs font-semibold text-rose-500 border border-rose-200 hover:bg-rose-50/50 px-3 py-1.5 rounded-lg transition">
                Configure Content
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Text Information Block (7 Columns) */}
        <div className="lg:col-span-6 xl:col-span-7 order-1 lg:order-2 space-y-6 lg:max-w-xl lg:pl-4">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Zoho Campaign
          </h2>
          
          <p className="text-sm md:text-base text-slate-700 leading-relaxed font-normal">
            Extend CRM functionalities by integrating with apps for marketing, sales, finance, booking, telephony, 
            communications, document management, and more. Just point, click, and configure apps without writing 
            any messy code.
          </p>

          <div className="pt-2">
            <button className="bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/10 transition-all text-sm transform active:scale-95">
              Get Started
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}