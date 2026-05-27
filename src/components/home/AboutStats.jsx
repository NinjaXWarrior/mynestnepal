"use client";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import CountUp from "react-countup";

const defaultStats = [
  {
    num: 95,
    suffix: "%",
    description: "Of our customers would recommend us to a friend",
  },
  {
    num: 20000,
    suffix: "+",
    description: "Clients served through pure dedication and support",
  },
  {
    num: 10000,
    suffix: "+",
    description: "Websites have been hosted using our services",
  },
];

const AboutStats = ({
  desktop_cover = "/images/optimized/about/cover_desktop.png",
  mobile_cover = "/images/optimized/about/mobile_cover.png",
  gradient,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  // Updated stats: CountUp needs 'end' to be a Number, not a string with % or +
  const stats = [
    {
      num: 95,
      suffix: "%",
      description: "Nepal-Hosted Infrastructure",
    },
    {
      num: 10000,
      suffix: "",
      description: "ISP-Optimized Connectivity",
    },
    {
      num: 10000,
      suffix: "+",
      description: "Optimized Bandwidth for Local Use",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const formatStatValue = (value, suffix) => {
    if (value >= 1000) {
      return `${Math.round(value / 1000)}k${suffix}`;
    }
    return `${Math.round(value)}${suffix}`;
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${
        gradient || "bg-linear-to-r from-[#042c50] via-[#072e53] to-[#083256]"
      }`}
    >
      <Image
        fill
        src={desktop_cover}
        alt="blue_cover"
        className="object-cover hidden md:block"
        priority
      />
      <Image
        fill
        src={mobile_cover}
        alt="blue_cover"
        className="object-cover block md:hidden"
      />

      <div className="container relative z-[2] px-4 sm:px-8 lg:px-10 xl:px-8 2xl:max-w-[1650px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 2xl:gap-20 py-10 lg:py-20">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="text-white! border-b-2 border-white pb-[30px] flex flex-col gap-4"
          >
            <h2 className="font-bold! text-[28px] sm:text-[40px] 2xl:text-[50px] leading-[100%] tracking-normal md:tracking-[-0.8px] text-white!">
              {isVisible ? (
                <CountUp
                  end={stat.num}
                  duration={1.2} // Fast, unified runtime across all properties
                  useEasing={false} // FORCED LINEAR: Ensures 95%, 20k, and 10k terminate at the identical millisecond frame
                  formattingFn={(value) => formatStatValue(value, stat.suffix)}
                  className="inline-block tabular-nums"
                />
              ) : (
                "0"
              )}
            </h2>
            <p className="text-[14px] sm:text-[16px] tracking-normal leading-[125%] font-medium">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutStats;