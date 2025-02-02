import Image from "next/image";
import React from "react";
import { poppinsfont } from "../font/poppins";

const WhyNest = () => {
  return (
    <div className="bg-gradient-to-r from-[#C9D5EB] to-[#FFFFFF] mt-10">
      <div className="container grid md:grid-cols-2">
        <div className="md:flex items-center justify-end hidden">
          <Image
            src="/images/home/wn1.png"
            width={550}
            height={550}
            alt="cloud hosting logo"
          />
        </div>
        <div className="flex flex-col items-start justify-center py-8">
          <div>
            <Image
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
              alt="Nest Nepal Logo"
              width={191}
              height={25}
            />
          </div>
          <div
            className={`${poppinsfont} font-[700] text-[48px] text-[#111111] max-w-[400px] leading-[60px] mt-8`}
          >
            Why go with <span className="text-[#1818B3]">Nest Nepal</span>?
          </div>
          <div
            className={`${poppinsfont} text-[16px] font-[400] text-[#111111] mt-4 max-w-[450px]`}
          >
            We believe the best technology is only as effective as the team
            behind it. That's why we provide expert support and so much more.
          </div>
          <div
            className={`${poppinsfont} font-[500] text-white bg-black px-10 py-2.5 text-[14.5px] mt-6`}
          >
            Get Help
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyNest;
