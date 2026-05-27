"use client";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import CountUp from "react-countup";

const AboutStats = ({
  desktop_cover = "/images/optimized/about/cover_desktop.png",
  mobile_cover = "/images/optimized/about/mobile_cover.png",
  gradient,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null); // Fixed: Added missing ref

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
      { threshold: 0.1 }, // Trigger a bit earlier for better UX
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef} // Fixed: Attached the ref here
      className={`relative ${gradient || "bg-linear-to-r from-[#042c50] via-[#072e53] to-[#083256]"
        }`}
    >
      <Image
        fill
        src={desktop_cover}
        alt="blue_cover"
        className="object-cover hidden md:block"
        priority // Good practice for "Above the fold" sections
      />
      <Image
        fill
        src={mobile_cover}
        alt="blue_cover"
        className="object-cover block md:hidden"
      />

      <div className="relative z-[2] px-4 sm:px-8 lg:px-10 xl:px-8  2xl:max-w-[1650px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 2xl:gap-20 py-16  ">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="text-white! border-b-2 border-white pb-[30px] flex flex-col gap-4"
          >
            <h2 className="font-bold!  text-[28px] sm:text-[40px] 2xl:text-[50px] leading-[100%] tracking-normal md:tracking-[-0.8px] text-white!">
              {isVisible ? (
                <CountUp
                  end={stat.num}
                  suffix={stat.suffix}
                  decimals={0}
                  duration={3}
                  separator=""
                  useEasing={true}
                  smartEasingThreshold={1000000}
                  className="inline-block tabular text-white!"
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