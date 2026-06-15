import Image from "next/image";
import React from "react";

export default function CopilotHealth() {
  return (
    <section className="bg-[#2D4029] py-16 sm:px-6 md:px-12 lg:px-16 w-full font-sans text-white">
      <div className="container mx-auto">
        {/* Main Section Header */}
        <div className="text-center mb-14">
          <h2 className=" text-white!">Microsoft Copilot for Every Workflow</h2>
        </div>

        {/* 3-Column Grid Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {/* Card 1: Ask freely and confidently */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
            <div className="w-full ">
              <Image
                src="/revamp/microsoft/1.png"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Learn About What You See with Vision
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Use AI-powered visual assistance to identify on-screen content,
                analyze images, and get instant contextual insights.
              </p>
            </div>
          </div>

          {/* Card 2: Find the right care */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
            <div className="w-full ">
              <Image
                src="/revamp/microsoft/2.png"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Plan Trips and Find Information Instantly
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Use Copilot as your personal travel assistant and smart finder
                to plan routes, search the web, and get quick answers to your
                questions.
              </p>
            </div>
          </div>

          {/* Card 3: Sources you can trust */}
          <div className="flex flex-col">
            {/* Asset Preview Container */}
            <div className="w-full ">
              <Image
                src="/revamp/microsoft/3.png"
                alt="Ask freely and confidently"
                width={400}
                height={300}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Typography Content Block */}
            <div className="mt-6">
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                Share Your Screen for Real-Time Assistance
              </h3>
              <p className="text-gray-200/90 text-sm leading-relaxed">
                Collaborate faster by sharing your screen and receiving instant
                AI-powered guidance, explanations, and task support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
