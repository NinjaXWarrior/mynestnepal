import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Values = () => {
  return (
    <div className="relative my-12">
      <div className="absolute top-0 -left-32 h-[400px] w-[400px] lg:min-h-[400px] lg:min-w-[400px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(59,_98,_254,_0.2)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
      <div className="absolute top-0 -left-64 h-[500px] w-[500px] lg:min-h-[500px] lg:min-w-[500px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(72,_172,_239,_0.4)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>

      <div className="container">
        <p
          className={`font-semibold text-[22px] sm:text-2xl md:text-4xl lg:text-[40px] leading-[140%] text-black text-center max-w-7xl mx-auto ${poppinsfont}`}
        >
          Nest Nepal truly values work-life balance. We work hard and deliver,
          but at the end of the day, you can switch-off.
        </p>
        <div className="mt-6 flex flex-col items-center">
          <Image
            src="/images/optimized/team/jayeshr.jpg"
            alt="John Rawal"
            width={80}
            height={80}
            className="rounded-full h-28 w-28"
          />
          <h3
            className={
              "font-semibold text-2xl leading-[140%] text-black " + dmsansfont
            }
          >
            John Rawal
          </h3>
          <p
            className={
              "font-medium text-xl leading-[140%] text-[#6E6E6E] " + dmsansfont
            }
          >
            Graphic Designer
          </p>
        </div>
      </div>

      <div
        className={`w-full bg-[#0067B8] text-white font-bold text-sm md:text-lg flex items-center py-2 mt-12 overflow-hidden whitespace-nowrap ${poppinsfont}`}
      >
        <div className="animate-marquee flex items-center w-full">
          <span className="mx-6">JOIN OUR TEAM</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">WORK–LIFE BALANCE</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">HOW IT WORKS</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">BUSINESS-GRADE EMAIL WITH CUSTOM DOMAINS</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">JOIN OUR TEAM</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">WORK–LIFE BALANCE</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">HOW IT WORKS</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">BUSINESS-GRADE EMAIL WITH CUSTOM DOMAINS</span>
        </div>
      </div>
    </div>
  );
};

export default Values;