"use client";
import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

// Fix 1: Accept `stat` as a prop (num + suffix), not just `percentage`
const StatCard = ({ stat, description }) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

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

  const formatStatValue = (value) => {
    // Fix 2: Use stat.suffix from the prop, not a separate argument
    const suffix = stat.suffix;
    if (value >= 1000) {
      return `${Math.round(value / 1000)}k${suffix}`;
    }
    return `${Math.round(value)}${suffix}`;
  };

  return (
    // Fix 3: Attach containerRef here so IntersectionObserver actually watches this card
    <div ref={containerRef} className="relative w-full max-w-md mx-auto group">
      <div className="absolute right-10 -bottom-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="267" height="32" viewBox="0 0 267 32" fill="none">
          <path d="M267 0H0L53.6023 32H267V0Z" fill="#D4DFFD" />
        </svg>
      </div>
      <div className="absolute left-10 -top-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="267" height="34" viewBox="0 0 267 34" fill="none">
          <path d="M196.462 0H0V34H267L196.462 0Z" fill="#D4DFFD" />
        </svg>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] p-8 sm:p-10 text-white min-h-55 flex flex-col justify-between">
        <div className="absolute inset-0 translate-x-12 pointer-events-none transform skew-x-12" />

        <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
          <div>
            <h3 className="text-5xl sm:text-[50px] font-semibold tracking-tight mb-3">
              {/* Fix 4: Use stat.num from prop; guard with isVisible */}
              {isVisible ? (
                <CountUp
                  end={stat.num}
                  duration={1.2}
                  useEasing={false}
                  formattingFn={formatStatValue}
                  className="inline-block tabular-nums"
                />
              ) : (
                <span className="inline-block tabular-nums">
                  {formatStatValue(0)}
                </span>
              )}
            </h3>
            <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed max-w-[240px]">
              {description}
            </p>
          </div>

          <div className="w-full h-[3px] bg-white mt-auto" />
        </div>
      </div>
    </div>
  );
};

export default function StatsSection() {
  const stats = [
    { num: 95,    suffix: "%",  description: "Nepal-Hosted Infrastructure" },
    { num: 10000, suffix: "",   description: "ISP-Optimized Connectivity" },
    { num: 10000, suffix: "+",  description: "Optimized Bandwidth for Local Use" },
  ];

  return (
    <section className="bg-white py-16 container xl:px-0 w-full flex items-center justify-center">
      <div className=" w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 pt-6">
          {/* Fix 5: Use `stats` (not `statsData`), pass `stat` + `description` as props */}
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              stat={stat}
              description={stat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}