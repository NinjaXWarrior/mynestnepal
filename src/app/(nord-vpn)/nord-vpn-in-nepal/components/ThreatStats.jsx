"use client";
import Image from "next/image";
import React from "react";

const ThreatStats = () => {
  const statsData = [
    {
      id: 1,
      cardType: "line-arc",
      value: "56%",
      description:
        "of reported malware incidents use a combination of attack methods",
      imageSrc: "/revamp/nord-vpn/threat1.webp",
    },
    {
      id: 2,
      cardType: "bars",
      prefix: "About every",
      value: "2 hours",
      description: "a ransomware incident occurs",
      imageSrc: "/revamp/nord-vpn/threat2.webp",
    },
    {
      id: 3,
      cardType: "gauge-arc",
      value: "40%",
      description: "of reported incidents are related to phishing",
      imageSrc: "/revamp/nord-vpn/threat3.webp",
    },
  ];

  return (
    <div className="w-full container py-12">
      {/* Outer wrapper — deep navy */}
      <div className="w-full bg-[#030914] rounded-2xl p-8 md:p-14 shadow-2xl border border-blue-950/40"
      style={{
          backgroundImage: `
            url('/revamp/nord-vpn/threat-bg.webp')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >

        {/* Section title */}
        <h2 className="text-white! text-center mb-12">
          Online threats by the numbers
        </h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {statsData.map((card) => (
            <div
              key={card.id}
              className="relative rounded-2xl overflow-hidden min-h-[430px] flex flex-col"
            >
              {/* Full-bleed background image */}
              <Image
                src={card.imageSrc}
                alt={card.value}
                fill
                className="object-cover"
                priority
              />

              {/* Subtle dark gradient so text stays legible */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#040f20]/80 via-[#040f20]/20 to-transparent" />

              {/* ── CARD 1: LINE-ARC ── */}
              {card.cardType === "line-arc" && (
                <div className="relative z-10 flex flex-col items-center justify-end flex-1 p-6 pb-8 gap-2">
                  <p className="text-white text-5xl font-semibold tracking-tight">
                    {card.value}
                  </p>
                  <p className="text-white text-center text-sm leading-relaxed max-w-[210px] font-medium">
                    {card.description}
                  </p>
                </div>
              )}

              {/* ── CARD 2: BARS ── */}
              {card.cardType === "bars" && (
                <div className="relative z-10 flex flex-col items-center justify-between flex-1 px-6 pt-8 pb-8">
                  {/* Top text */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-white text-sm font-medium tracking-wider">
                      {card.prefix}
                    </span>
                    <p className="text-white text-[40px] font-bold tracking-tight">
                      {card.value}
                    </p>
                    <p className="text-white text-sm leading-relaxed text-center max-w-[200px] font-medium">
                      {card.description}
                    </p>
                  </div>
                </div>
              )}

              {/* ── CARD 3: GAUGE-ARC ── */}
              {card.cardType === "gauge-arc" && (
                <div className="relative z-10 flex flex-col items-center justify-end flex-1 p-6 pb-8 gap-2">
                  <p className="text-white tracking-normal text-5xl font-semibold">
                    {card.value}
                  </p>
                  <p className="text-white text-center text-sm leading-relaxed max-w-[210px] font-medium">
                    {card.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ThreatStats;