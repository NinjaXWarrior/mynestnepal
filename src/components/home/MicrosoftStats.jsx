"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const MicrosoftStats = ({
  desktop_cover = "/images/about/cover_desktop.png",
  mobile_cover = "/images/365/mobile_frame.png",
  gradient,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  // Intersection Observer to trigger animation when component is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      num: 500,
      suffix: "+",
      description: "Organizations Empowered",
    },
    {
      num: 99.9,
      suffix: "%",
      description: "Uptime & Reliability",
      decimals: 1,
    },
    {
      num: 24,
      suffix: "/7",
      description: "Cloud Availability",
    },
  ];

  return (
    <div
      ref={containerRef}
      className={`relative ${gradient || "bg-linear-to-r from-[#042c50] via-[#072e53] to-[#083256]"
        }`}
    >
      {/* Desktop Image */}
      <Image
        quality={95}
        fill
        src={desktop_cover}
        alt="blue_cover"
        className="object-cover hidden lg:block"
      />

      {/* Mobile Image */}
      <Image
        fill
        quality={90}
        src={mobile_cover}
        alt="blue_cover"
        className="object-cover block lg:hidden"
      />

      <div className="relative z-[2] container">
        <div className="grid grid-cols-1 lg:grid-cols-3 container gap-4 2xl:gap-6 py-[3rem] sm:py-[4rem] md:py-[6.5rem] 2xl:py-[8.5rem]">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="lg:text-[#01395C] lg:p-6 lg:rounded-xl border-b-2 pb-3 lg:border-b-0 flex flex-col gap-4 md:gap-6 lg:bg-white/10 lg:backdrop-blur-xs"
            >
              <h2 className="heading2 !font-[700]">
                {isVisible ? (
                  <CountUp
                    end={stat.num}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    duration={4}
                    separator=","
                    useEasing={true}
                    className="text-6xl"
                  />
                ) : (
                  "0"
                )}
              </h2>
              <p className="text-lg tracking-normal leading-[100%] ">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MicrosoftStats;
