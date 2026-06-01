"use client";

import Image from "next/image";
import data from "@/data/microsoft-azure.json"; 

const Benefits = () => {
  const { features_section } = data;
  const features = features_section.items;

  return (
   <section 
      className="bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url("/revamp/microsoft-azure/benefit-bg.png")` }}
>
     <div className="container py-12" id="benefits" 
    >
      <div
        className={
          "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " 
        }
      >
        <h2>{features_section.title}</h2>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-rows-2 lg:grid-cols-1">
        {/* Top Grid Row: First 2 Elements */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {features.slice(0, 2).map((feature, index) => (
            <div
              key={index}
              className="flex flex-col bg-[#F8FAFB] rounded-2xl border-[1px] border-[#E6E6E6] p-6"
            >
              <div className="flex justify-center md:justify-end items-center rounded-2xl">
                <Image
                  src={feature.image}
                  height={feature.height}
                  width={feature.width}
                  alt={feature.alt}
                  className="w-full h-full"
                />
              </div>
              <div className="pt-6 flex flex-col justify-end gap-2">
                <p
                  className={
                    "font-semibold text-lg sm:text-xl text-[#303030] leading-6 "
                  }
                >
                  {feature.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base text-[#565656] leading-6 max-w-lg " 
                  }
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom Grid Row: Remaining Elements */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.slice(2).map((feature, index) => (
            <div
              key={index}
              className="p-6 grid bg-[#F8FAFB] rounded-2xl border-[1px] border-[#E6E6E6]"
            >
              <div className="pt-6 flex justify-center items-center rounded-t-2xl">
                <Image
                  src={feature.image}
                  height={feature.height}
                  width={feature.width}
                  alt={feature.alt}
                  className="w-full h-full"
                />
              </div>
              <div className="flex flex-col justify-end gap-2">
                <p
                  className={
                    "font-semibold text-lg sm:text-xl text-[#303030] leading-6 "
                  }
                >
                  {feature.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base text-[#565656] leading-6 max-w-lg " 
                  }
                >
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
};

export default Benefits;