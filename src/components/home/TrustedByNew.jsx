"use client";

import React from "react";
import Image from "next/image";

const TrustedByNew = () => {
    const trustedByLogos = [
        '/images/trusted/20.png',
        '/images/trusted/2.png',
        '/images/trusted/3.png',
        '/images/trusted/4.png',
        '/images/trusted/6.png',
        '/images/trusted/7.png',
        '/images/trusted/8.png',
        '/images/trusted/9.png',
        '/images/trusted/10.png',
      ];

  return (
    <div>
      <div className="container pt-56 lg:pt-36 pb-10">
        <div className="flex flex-row flex-wrap items-center justify-center">
          <div className="basis-full md:basis-1/6 flex flex-row items-end justify-around pe-6">
            <di className="flex flex-col items-center justify-center font-[500] text-[20px]">
              Trusted by the Best Clientele List
            </di>
            <div className="hidden md:block">
              <Image
                src="/images/home/trust-line.png"
                width={7}
                height={7}
                alt="border"
              />
            </div>
          </div>
          <div className="basis-full md:basis-5/6 ps-8 mt-10 md:mt-0 md:w-5/6 w-full h-[120px] flex items-center justify-center">
            <div className="trusted-container">
              <div className="trustedByContainer">
                {trustedByLogos.map((logo, index) => (
                  <div key={index} className="logoWrapper">
                    <img src={logo} alt={`trusted-by-logo-${index}`} className="trusted-img" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedByNew;
