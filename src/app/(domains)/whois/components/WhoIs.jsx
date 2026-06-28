

import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

const features = [
  "Send real-time queries directly to official global domain registries ",
  "Fetch hidden technical nameserver records and active creation dates.",
  "Display available owner contact details on an easy visual dashboard. "

]

function DomainFeaturesSection() {
  return (
    <div className="w-full  flex items-center justify-center py-12 px-6 ">
      <div className="container w-full grid grid-cols-1 lg:grid-cols-2 gap-12 2xl:gap-16 items-center">

        {/* Left Side: Mockup Image Content */}
        <div className="relative flex justify-center lg:justify-start">
          <Image
            src={"/revamp/whois/left.webp"}
            height={500}
            width={600}
            alt='who is lookup'
          />
        </div>

        {/* Right Side: Text & Features Content */}
        <div className="flex flex-col items-start ">
          {/* Tag Pill */}
          <span
            style={{
              background: "linear-gradient(94deg, #89BFFF 0%, #E6F2FF 20%, #EBF4FF 80%, #89BFFF 100%)"
            }}
            className=" text-[#1A326D] text-[14px] font-semibold px-4 py-1.5 rounded-full  mb-5">
            WHOIS Guide
          </span>

          {/* Main Heading */}
          <h2 className="text-[#1A1A1A] text-[36px] md:text-[40px] font-bold tracking-tight leading-[115%] mb-6">
            What is a WHOIS lookup and how does it work?
          </h2>

          {/* Paragraph description */}
          <p className="text-[#1A1A1A] text-[18px] leading-relaxed mb-8 font-normal">
            WHOIS lookup is a digital directory search mainly used to find public data behind any registered domain name. When someone types a domain address, our lookup tool queries official global registries to pull up technical server details and owner contact records in real time.
          </p>

          {/* Checklist */}
          <div className="space-y-4 w-full mb-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#1D61E2]" strokeWidth={3} />
                </div>
                <p className="text-[#3A3A3A] text-[14.5px] font-medium">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <button className="bg-[#16388A] hover:bg-[#0F2968] text-white font-medium text-[14px] px-7 py-3.5 rounded-md transition-colors shadow-xs">
            Check Plans
          </button>
        </div>

      </div>
    </div>
  );
}

export default DomainFeaturesSection;
