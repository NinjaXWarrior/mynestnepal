import Image from 'next/image';
import React from 'react';

export default function GetCopilot() {
  return (
    <section className="bg-[#FFDA99]">
      <div className="bg-white rounded-b-[100px]">
    <div className=" py-16 px-6 md:px-12 container mx-auto ">
      {/* Centered Heading */}
      <div className="text-center mb-12">
        <h2 className="">
          Get Copilot
        </h2>
      </div>

      {/* 3-Column Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        
        {/* Card 1: On your PC or Mac */}
        <div className="flex flex-col">
          {/* Card Graphic Container */}
          <div className="w-full ">
          <Image
                src="/revamp/microsoft/device.webp"
                alt="Copilot on PC"
                width={800}
                height={500}
                className="w-full h-full object-contain"
              />
          </div>
          {/* Card Content */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2.5">
             On Your PC or Mac

            </h3>
            <p className="text-gray-700 text-[16px] leading-relaxed">
              Access Microsoft Copilot online for real-time assistance, smarter productivity, and AI-powered support for everyday tasks.
            </p>
          </div>
        </div>

        {/* Card 2: On your phone */}
        <div className="flex flex-col">
          {/* Card Graphic Container */}
          <div className="w-full">
                    <div className="w-full ">
          <Image
                src="/revamp/microsoft/copilot.webp"
                alt="Copilot on PC"
                width={800}
                height={500}
                className="w-full h-full object-contain"
              />
          </div>
          </div>
          {/* Card Content */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2.5">
On Your Phone            </h3>
            <p className="text-gray-700 text-[16px] leading-relaxed">
            Use Microsoft Copilot anywhere to get quick answers, generate ideas, and stay productive.

            </p>
          </div>
        </div>

        {/* Card 3: Try Copilot online */}
        <div className="flex flex-col">
          {/* Card Graphic Container */}
          <div className="w-full">
            {/* Mock Full-screen UI Panel */}
            <div className="w-full ">
          <Image
                src="/revamp/microsoft/rename.webp"
                alt="Copilot on PC"
                width={800}
                height={500}
                className="w-full h-full object-contain"
              />
          </div>
          </div>
          {/* Card Content */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2.5">
              Try Copilot Online

            </h3>
            <p className="text-gray-700 text-[16px] leading-relaxed">
             Start using Microsoft Copilot for free and get instant answers, creative ideas, and AI assistance anytime.
            </p>
          </div>
        </div>

      </div>
    </div>
    </div>
    </section>
  );
}