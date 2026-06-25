'use client';

import { useState } from 'react';

export default function AffiliateAssets() {
  // Track which accordion item is expanded (defaulting to 'logo' as seen in the image)
  const [expandedSection, setExpandedSection] = useState('logo');

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 ">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Accordion Content */}
        <div className="lg:col-span-7 w-full">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-3">
            Nest Nepal affiliate assets
          </h1>
          <p className="text-lg text-gray-600 mb-12">
            Get the most out of your partnership with our branded assets.
          </p>

          <div className="border-b border-gray-200">
            {/* Section 1: Logo */}
            <div className="border-t border-gray-200 py-5">
              <button
                onClick={() => toggleSection('logo')}
                className="w-full flex justify-between items-center text-left text-xl font-semibold text-gray-800 hover:text-gray-900 focus:outline-none"
              >
                <span>Nest Nepal logo</span>
                <span className="text-2xl font-light text-gray-500 w-6 h-6 flex items-center justify-center">
                  {expandedSection === 'logo' ? '−' : '+'}
                </span>
              </button>
              
              {expandedSection === 'logo' && (
                <div className="mt-4 pr-12 transition-all duration-300 ease-in-out">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    The original Nest Nepal logo should be used whenever possible. The white logo version 
                    should only be used on dark or busy backgrounds.
                  </p>
                  <button className="text-blue-600 font-semibold hover:underline flex items-center gap-1">
                    Download
                  </button>
                </div>
              )}
            </div>

            {/* Section 2: Banners */}
            <div className="border-t border-gray-200 py-5">
              <button
                onClick={() => toggleSection('banners')}
                className="w-full flex justify-between items-center text-left text-xl font-semibold text-gray-800 hover:text-gray-900 focus:outline-none"
              >
                <span>Banners</span>
                <span className="text-2xl font-light text-gray-500 w-6 h-6 flex items-center justify-center">
                  {expandedSection === 'banners' ? '−' : '+'}
                </span>
              </button>
              
              {expandedSection === 'banners' && (
                <div className="mt-4 pr-12 text-gray-600 leading-relaxed">
                  <p className="mb-4">
                    Access promotional web banners optimized for sidebars, footers, and blog posts.
                  </p>
                  <button className="text-blue-600 font-semibold hover:underline">
                    Download Banners Pack
                  </button>
                </div>
              )}
            </div>

            {/* Section 3: Affiliate FAQs */}
            <div className="border-t border-gray-200 py-5">
              <button
                onClick={() => toggleSection('faqs')}
                className="w-full flex justify-between items-center text-left text-xl font-semibold text-gray-800 hover:text-gray-900 focus:outline-none"
              >
                <span>Affiliate FAQs</span>
                <span className="text-2xl font-light text-gray-500 w-6 h-6 flex items-center justify-center">
                  {expandedSection === 'faqs' ? '−' : '+'}
                </span>
              </button>
              
              {expandedSection === 'faqs' && (
                <div className="mt-4 pr-12 text-gray-600 leading-relaxed">
                  <p>
                    Find answers to frequently asked questions about commission payouts, tracking cookies, and program rules.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Showcase Panel */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-[#edf4ff] rounded-2xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
            
            {/* Top Brand Banner */}
            <div className="bg-[#0b3c95] rounded-xl p-8 flex items-center justify-center relative overflow-hidden min-h-[140px] shadow-sm">
              <div className="flex items-center gap-3 text-white">
                {/* Simulated Logo Icon */}
                <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 22h4l6-12 6 12h4L12 2zm0 6l4 8H8l4-8z"/>
                </svg>
                <span className="text-2xl font-bold tracking-wider">NEST NEPAL</span>
              </div>
            </div>

            {/* Bottom Split Grid */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* Product Mockup/Asset Tile */}
              <div className="relative bg-white rounded-xl overflow-hidden aspect-square shadow-sm flex flex-col justify-between group">
                {/* Replace background/content with your real image source if needed */}
                <div className="flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-gray-50 to-white">
                  <div className="text-center transform rotate-12 font-bold text-gray-400 border-2 border-dashed border-gray-300 p-2 text-xs rounded">
                    Bottle Mockup
                  </div>
                </div>
                
                {/* Download Overlay Bar */}
                <button className="w-full bg-[#627792] hover:bg-[#51637c] text-white py-2.5 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                  </svg>
                  Download
                </button>
              </div>

              {/* Minimalist Logo Tile */}
              <div className="bg-white rounded-xl aspect-square shadow-sm flex items-center justify-center p-8">
                {/* Simulated dark abstract logo element */}
                <svg className="w-full h-full text-[#111827] fill-current" viewBox="0 0 24 24">
                  <path d="M4 4h4l4 7 4-7h4l-6 10 6 10h-4l-4-7-4 7H4l6-10L4 4z"/>
                </svg>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}