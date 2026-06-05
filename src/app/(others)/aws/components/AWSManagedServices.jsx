"use client"
import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';

const AWSManagedServices = () => {
  const [activeIndex, setActiveIndex] = useState(0); 
  const autoPlayRef = useRef(null);

  const services = [
    {
      id: '01',
      title: 'Manage Resources',
      description: 'Streamline and organize your cloud infrastructure effortlessly with automated provisioning and resource management.',
      icon: "/images/optimized/aws/setting.svg"
    },
    {
      id: '02',
      title: 'Analyze Data',
      description: 'Unlock insights from your operational data to optimize performance, reduce costs, and predict future resource needs.',
      icon: "/images/optimized/aws/setting.svg"
    },
    {
      id: '03',
      title: 'Deploy Applications',
      description: 'Accelerate deployment cycles with automated pipelines, ensuring secure and compliant application delivery.',
      icon: "/images/optimized/aws/setting.svg"
    },
    {
      id: '04',
      title: 'Monitor Services',
      description: 'Users have the ability to create, edit, and delete various cloud resources like virtual machines, storage containers, databases, and similar items.',
      icon: "/images/optimized/aws/setting.svg"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  useEffect(() => {
    autoPlayRef.current = handleNext;
  });

  useEffect(() => {
    const play = () => {
      autoPlayRef.current();
    };

    const interval = setInterval(play, 5000); 
    
    return () => clearInterval(interval);
  }, [activeIndex]); 

  return (
    /* Added mx-auto and px-10 to provide reliable padding and alignment on both sides */
    <div className="flex py-10 flex-col justify-between items-center select-none mx-auto px-10 max-w-[1400px]">
      
      {/* Header Section */}
      <div className="text-center mt-4 mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold text-[#242424] tracking-tight">
          What are <span className="text-[#F18C46]">AWS Managed Services?</span>
        </h1>
        <p className="text-sm md:text-base text-[#313131] mt-3">
          AWS Managed Services is a collection of tools and services related to Amazon Web Services, or AWS.
        </p>
      </div>

      {/* Main Content Layout Wrapper */}
      {/* Changed container to max-w-5xl to pull the entire width of the 4 boxes inward */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-6">
        
        {/* Cards Row */}
        <div className="flex flex-col lg:flex-row gap-4 w-full h-auto lg:h-[350px]">
          {services.map((service, index) => {
            const isExpanded = index === activeIndex;
            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden cursor-pointer rounded-2xl p-6 flex flex-col justify-between h-[340px] lg:h-full shadow-sm transition-all duration-500 ease-in-out ${
                  isExpanded
                    ? 'bg-white flex-[1.8]'
                    : 'bg-[linear-gradient(180deg,#FCD152_0%,#F47E32_100%)] flex-1 before:absolute before:inset-0 before:bg-[linear-gradient(1.99deg,#FCD152_-30.35%,#F47E32_116.61%)] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-[1000ms] before:ease-in-out'
                }`}
              >
                {/* Z-Index wrapper to keep content visible over the pseudo-element gradient */}
                <div className="relative z-10 flex flex-col justify-between h-full w-full min-w-[140px]">
                  <div>
                    {/* Service Icon Container */}
                    <div className={`w-fit rounded-lg mb-4 transition-all duration-500 ${
                      isExpanded 
                        ? 'brightness-100 invert-0' 
                        : 'opacity-70 group-hover:opacity-100 brightness-0 invert'
                    }`}>
                      <Image 
                        src={service.icon} 
                        alt={`${service.title} icon`}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                    
                    <h3 className={`text-xl font-bold tracking-tight mb-3 transition-colors duration-500 ${
                      isExpanded 
                        ? 'text-[#242424]' 
                        : 'text-[#242424] group-hover:text-[#242424]/80'
                    }`}>
                      {service.title}
                    </h3>
                    
                    {isExpanded && (
                      <p className="text-gray-600 text-xs md:text-sm leading-relaxed transition-opacity duration-500">
                        {service.description}
                      </p>
                    )}
                  </div>

                  <span className={`text-4xl md:text-5xl font-bold tracking-tighter transition-colors duration-500 ${
                    isExpanded 
                      ? 'text-gray-900' 
                      : 'text-orange-950/20 group-hover:text-yellow-950/20'
                  }`}>
                    {service.id}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Proportional Underline Indicator System */}
        <div className="w-full hidden lg:flex gap-4 items-center h-[3px]">
          {services.map((_, index) => {
            const isExpanded = index === activeIndex;
            return (
              <div 
                key={index}
                className={`h-full rounded-full bg-white relative overflow-hidden transition-all duration-600 ease-in-out ${
                  isExpanded ? 'flex-[1.8]' : 'flex-1'
                }`}
              >
                {/* Colored overlay bar */}
                <div 
                  className={`absolute inset-0 bg-[#E07A43] rounded-full origin-left ${
                    isExpanded 
                      ? 'scale-x-100 transition-transform duration-[5000ms] ease-linear' 
                      : 'scale-x-0 transition-none'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Carousel Slider Navigation Buttons */}
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={handlePrev}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E07A43] hover:bg-[#c96935] text-white transition-colors"
            aria-label="Previous service"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E07A43] hover:bg-[#c96935] text-white transition-colors"
            aria-label="Next service"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Footer Support Banner */}
        <div className="w-full bg-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm border border-gray-50 mt-4 mb-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="p-3 bg-[#FFF3E9] rounded-full text-[#E07A43]">
             <Image 
               src="/images/optimized/aws/chat.svg"
               alt='chat svg'
               width={20}
               height={20}
               className='object-cover'
             />
            </div>
            <div>
              <h4 className="text-[22px] font-bold text-[#2A2A2D]">24/7 support</h4>
              <p className="text-base text-[#4F5054] mt-1">
                Get help and advice from our friendly customer support team through email or live chat, or visit our{' '}
                <a href="#support" className="text-[#E07A43] font-medium text-base underline">
                  Support Center
                </a>
                .
              </p>
            </div>
          </div>
          <button className="bg-[#E07A43] hover:bg-[#c96935] text-white font-medium text-base px-6 py-3 rounded-xl transition-colors shrink-0">
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
};

export default AWSManagedServices;