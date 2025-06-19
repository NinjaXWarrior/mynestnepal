import React from "react";
import { Check, X } from "lucide-react";
import Image from "next/image";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const featureList = [
  {
    feature: "Servers and regions",
    other: "Limited servers, few regions",
    nord: "7,800+ servers in 60+ countries",
  },
  {
    feature: "Speed and performance",
    other: "Slower, ad-supported",
    nord: "Ultra-fast with NordLynx",
  },
  {
    feature: "Privacy",
    other: "Questionable privacy",
    nord: "Independently audited",
  },
  {
    feature: "Threat Protection",
    other: "No Threat Protection / Malware Blocker",
    nord: "Built-in Threat Protection",
  },
  {
    feature: "Streaming Support",
    other: "Unreliable Netflix and streaming support",
    nord: "Unlocks Netflix, Hulu, BBC",
  },
  {
    feature: "Dedicated IP",
    other: "No Dedicated IP Option",
    nord: "Dedicated IP Option",
  },
  {
    feature: "Device Support",
    other: "1–2 (Free) Devices only",
    nord: "Up to 10 devices per account",
  },
  {
    feature: "Encryption Standard",
    other: "AES–128 or lower",
    nord: "AES–256–bit, industry standard",
  },
  {
    feature: "Kill Switch",
    other: "No Kill Switch",
    nord: "Kill Switch",
  },
  {
    feature: "Split Tunneling",
    other: "No Split Tunneling",
    nord: "Split Tunneling",
  },
  {
    feature: "Router & IoT Support",
    other: "No Router & IoT Support",
    nord: "Router & IoT Support",
  },
  {
    feature: "Dark Web Monitoring",
    other: "No Dark Web Monitor",
    nord: "Dark Web Monitor",
  },
  {
    feature: "Customer Support",
    other: "No 24/7 Live Support",
    nord: "24/7 Live Support (via Nest Nepal and global)",
  },
  // {
  //   feature: "Trial & Refund Policy",
  //   other: "Free trial (with ads)",
  //   nord: "7-day mobile trial + 30-day refund",
  // },
];

const renderFeatureList = (type) => {
  return featureList.map((item, idx) => {
    const isNord = type === "nord";
    const value = isNord ? item.nord : item.other;
    const Icon = isNord ? Check : X;
    const color = isNord ? "#2971F1" : "#FF3B3B";

    return (
      <div
        key={idx}
        className={"flex items-center gap-3 text-sm sm:text-lg text-[#2C2C2C] font-[500] "+ dmsansfont}
      >
        <Icon size={20} color={color} strokeWidth={3} />
        <span>{value}</span>
      </div>
    );
  });
};

const Turn = () => {
  return (
    <section className="container my-12">
      <div className="text-center pb-12">
        <p className={"text-sm sm:text-base font-semibold text-[#303030] "+ poppinsfont}>
          What’s the Difference and{" "}
          <span className="bg-gradient-to-r from-[#303030] to-[#4580FF] text-transparent bg-clip-text">
            Why It Matters
          </span>
        </p>
        <h2 className={"text-[22px] sm:text-3xl md:text-[40px] font-bold text-[#303030] !leading-[130%] mt-5 max-w-[897px] mx-auto "+ montserratfont}>
          Antivirus Blocks Viruses.{" "}
          <span className="bg-gradient-to-r from-[#303030] to-[#4580FF] text-transparent bg-clip-text">
            NordVPN Blocks
          </span>{" "}
          Everything Else.
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="space-y-6">
          <div className="bg-[#F2F2F2] rounded-2xl flex justify-center items-end h-52 md:h-72">
            <Image
              src="/images/optimized/nord-vpn/other.png"
              width={250}
              height={177}
              alt="Other VPN"
              className="object-contain"
            />
          </div>
          <div className="hidden md:flex items-center justify-center gap-4">
            <div className="h-[1.5px] w-1/3 bg-gradient-to-r from-[#EBEBEB] to-[#B5B5B5] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#B5B5B5] rounded-full" />
            </div>
            <div className={"w-1/3 py-1 border-[1.5px] border-[#EBEBEB] rounded-full text-center text-[#B5B5B5] text-[22px] font-medium "+ poppinsfont}>
              Others VPNs
            </div>
            <div className="h-[1.5px] w-1/3 bg-gradient-to-l from-[#EBEBEB] to-[#B5B5B5] relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#B5B5B5] rounded-full" />
            </div>
          </div>
          <div className="space-y-4">{renderFeatureList("others")}</div>
        </div>
        <div className="space-y-6">
          <div className="bg-[#F2F2F2] rounded-2xl flex justify-center items-end h-52 md:h-72">
            <Image
              src="/images/optimized/nord-vpn/nord.png"
              width={250}
              height={177}
              alt="Nord VPN"
              className="object-contain"
            />
          </div>
          <div className="hidden md:flex items-center justify-center gap-4">
            <div className="h-[1.5px] w-1/3 bg-gradient-to-r from-[#E6E6FF] to-[#2971F1] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#2971F1] rounded-full" />
            </div>
            <div className={"w-1/3 py-1 border-[1.5px] border-[#2971F1] rounded-full text-center text-[#2971F1] text-[22px] font-medium "+ poppinsfont}>
              Nord VPN
            </div>
            <div className="h-[1.5px] w-1/3 bg-gradient-to-l from-[#E6E6FF] to-[#2971F1] relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-[#2971F1] rounded-full" />
            </div>
          </div>
          <div className="space-y-4">{renderFeatureList("nord")}</div>
        </div>
      </div>
    </section>
  );
};

export default Turn;
