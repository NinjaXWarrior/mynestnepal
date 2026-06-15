import Image from 'next/image';
import React from 'react';

export default function WhyChoose() {
  // 1. Move your features into a dataset with custom sizing attributes
  const FEATURES_DATA = [
    {
      imgSrc: "/images/optimized/microsoft-partner/point1.png",
      alt: "Microsoft-Certified Expertise Logo",
      title: "Microsoft Licensing & Solutions",
      description:
        "Access genuine Microsoft 365, Azure, Copilot, Power BI, and enterprise licensing solutions tailored to your business needs, budget, and future growth plans.",
      width: 37,
      height: 37,
      className: "size-[32px]",
    },
    {
      imgSrc: "/revamp/icons/localSupport.svg",
      
      alt: "Microsoft Licensing & Solutions",
      title: "Expert Setup & Local Support",
      description:
        "Receive expert assistance for deployment, migration, user management, and ongoing optimization with reliable 24/7 local support whenever you need help.",
      width: 20,
      height: 20,
      className: "size-[37px]",
    },
    {
      imgSrc: "/images/optimized/microsoft-partner/logo.png",
      alt: "Microsoft Solutions Logo",
      title: "Expert Setup & Local Support",
      description:
        "Receive expert assistance for deployment, migration, user management, and ongoing optimization with reliable 24/7 local support whenever you need help.",
      width: 45,
      height: 35,
      className: "size-[32px] mx-1",
    },
    {
      imgSrc: "/revamp/icons/localSupport.svg",
      alt: "Local Support Logo",
      title: "Secure & Future-Ready Technology",
      description:
        "Boost your business with secure cloud, productivity, and collaboration tools designed to improve efficiency, scalability, and long-term growth.",
      width: 37,
      height: 37,
      className: "size-[30px]",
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
            Why Choose <span className="text-[#1D4ED8]">Nest Nepal</span> as Your Microsoft Partner?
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