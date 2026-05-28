import Image from 'next/image';
import React from 'react';

export default function CopilotHealth() {
  return (
    <section className="bg-[#2D4029] py-16 px-6 md:px-12 lg:px-16 w-full font-sans text-white">
      <div className="container mx-auto">
        
        {/* Main Section Header */}
        <div className="text-center mb-14">
          <h2 className=" text-white!">
            Copilot for health at a glance
          </h2>
        </div>

        {/* 3-Column Grid Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          
          {/* Card 1: Ask freely and confidently */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
            <div className="w-full ">
              <Image
                src="/revamp/microsoft/confident.webp"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Ask freely and confidently
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Get answers to support you and your family's health journey in private chats.
              </p>
            </div>
          </div>

          {/* Card 2: Find the right care */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
            <div className="w-full ">
              <Image
                src="/revamp/microsoft/care.webp"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Find the right care
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Look for nearby doctors, dentists, and specialties by gender, language, and other preferences.
              </p>
            </div>
          </div>

          {/* Card 3: Sources you can trust */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
             <div className="w-full ">
              <Image
                src="/revamp/microsoft/sources.webp"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Sources you can trust
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Get answers from credible sources like government agencies, academic institutions, and peer-reviewed journals.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}