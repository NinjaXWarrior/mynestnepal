import Image from 'next/image';
import React from 'react';

export default function WhyChoose() {
  // 1. Move your features into a dataset with custom sizing attributes
  const FEATURES_DATA = [
    {
      imgSrc: "/images/optimized/microsoft-partner/point1.png",
      alt: "Microsoft-Certified Expertise Logo",
      title: "Zoom-Certified Expertise",
      description:
        "Team of Microsoft-certified professionals with expertise across Microsoft 365, Defender, Copilot, and Power BI.",
      width: 37,
      height: 37,
      className: "size-[37px]",
    },
    {
      imgSrc: "/images/optimized/microsoft-partner/logo.png",
      alt: "Microsoft Solutions Logo",
      title: "Complete Zoom Solutions",
      description:
        "End-to-end deployment from setup to licensing, including tailored solutions for businesses, startups, and IT teams.",
      width: 45,
      height: 35,
      className: "size-[32px] mx-1",
    },
    {
      imgSrc: "/revamp/icons/localSupport.svg",
      alt: "Local Support Logo",
      title: "Local Support, Zoom Standards",
      description:
        "Nepal-based priority support with quick response times and genuine Microsoft licensing.",
      width: 37,
      height: 37,
      className: "size-[37px]",
    },
  ];

  return (
    <section
      className="py-10 lg:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('/images/optimized/microsoft-partner/why-choose-bg.png')`,
      }}
    >
      <div className="container flex flex-wrap lg:flex-nowrap gap-12 xl:gap-18 2xl:gap-20 items-center">

        {/* Left Column: Video Placeholder */}
        <div className="relative aspect-square w-full max-w-125 mx-auto lg:mx-0 bg-[#F3F3F3] rounded-2xl flex items-center justify-center group cursor-pointer border border-gray-100 shadow-sm transition hover:shadow-md">
          {/* Play Button */}
          <div className="w-20 h-20 bg-transparent flex items-center justify-center transition transform group-hover:scale-110">
            <svg
              className="w-16 h-16 text-[#CCCCCC] group-hover:text-gray-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Right Column: Features Content */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-[1.2] tracking-tight">
            Why Choose <span className="text-[#1D4ED8]">Nest Nepal</span> as Your Zoom Partner in Nepal?
          </h2>

          <div className="space-y-6 pt-2 max-w-2xl">
            {/* 2. Map through the array to generate features dynamically */}
            {FEATURES_DATA.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="shrink-0 mt-1">
                  <Image
                    src={feature.imgSrc}
                    alt={feature.alt}
                    width={feature.width} 
                    height={feature.height} 
                    className={feature.className}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}