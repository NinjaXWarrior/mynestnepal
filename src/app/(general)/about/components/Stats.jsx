import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
import React from "react";

const Fuel = () => {
  return (
    /* 1. Full-width wrapper to take up the entire screen edge-to-edge */
    <div className="w-full bg-[#ECF3FF] py-12 lg:py-20 my-12">
      
      {/* 2. Inner container to keep code content locked to your grid alignment margins */}
      <div className="container mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
        
        {/* Left Column: Fixed to render centered on mobile and scale correctly */}
        <div className="flex justify-center items-center w-full">
          <div className="relative hidden lg:block w-full max-w-[485px] aspect-square">
            <Image
              src="/revamp/about/fuel.webp"
              alt="Fueling Your Vision diagram"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>
        
        {/* Right Column: Text content layout container */}
        <div className="flex flex-col justify-center">
          <h2 className={`font-semibold text-[26px] sm:text-3xl md:text-4xl lg:text-5xl leading-tight sm:leading-[44px] lg:leading-[59px] max-w-[611px] text-[#2F2F2F] ${montserratfont}`}>
            Fueling Your Vision in the Digital Age
          </h2>
          <p className={`font-[500] text-sm sm:text-base leading-6 md:leading-7 text-[#282828] pt-4 max-w-[580px] ${dmsansfont}`}>
            Since 2020, Nest Nepal has been revolutionizing the digital sphere
            in Nepal with unmatched performance, reliability, and 24/7 support.
            <span className="block mt-3">
              We believe in authenticity, transparency, and powering digital
              dreams through real connections.
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Fuel;