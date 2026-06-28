'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function AffiliateAssets() {
  // Track which accordion item is expanded (defaulting to 'logo')
  const [expandedSection, setExpandedSection] = useState('logo');

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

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
          {/* Fixed Container: Given relative positioning, a defined height, and rounded styling */}
          <div className="relative w-full h-80 sm:h-96 lg:h-[450px] rounded-[24px] overflow-hidden bg-gray-50 shadow-sm">
            <Image
              src="/revamp/affiliates/right.webp"
              alt="Nest Nepal affiliate asset graphic showcase"
              fill
              className="object-cover"
              sizes="(max-w-1024px) 100vw, 40vw"
              priority
            />
          </div>
        </div>

      </div>
    </div>
  );
}