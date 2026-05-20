"use client";
import GsapFaq from "@/components/reusables/GsapFaq";
import Image from "next/image";
import { useRef, useState } from "react";

const InternationalVpsFeats = () => {
  const whyWindowVps = [
    {
      question: "Dedicated CPU & RAM",
      answer: `Get guaranteed performance with dedicated CPU and RAM resources—ideal for high-performance VPS hosting to run apps smoothly.`,
    },
    {
      question: "Global Server Locations",
      answer: `Deploy your servers across multiple global locations to reach users faster perfect for global VPS hosting with worldwide accessibility.`,
    },
    {
      question: "Low-Latency Connectivity",
      answer: `Experience ultra-fast network connections with low latency for smooth data transfer low-latency VPS hosting for optimal performance.`,
    },
    {
      question: "DDoS Security Protection",
      answer: `Protect your servers from cyber threats with advanced DDoS protection, trusted secure VPS hosting to keep your services online.`,
    },
    {
      question: "Full Root Access",
      answer: `Enjoy complete control of your server with full root access, making it the managed VPS hosting solution for developers and enterprises.`,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  return (
    <div className="container flex flex-col lg:flex-row gap-[50px] 2xl:gap-22 justify-between items-start my-[1rem] mb-[4rem]! ">
      <div className="lg:flex-1 space-y-4">
        <p
          className="text-[#3174f0] px-3 py-1 text-[14px]  w-fit rounded-full"
          style={{ background: `#E8F0FF` }}
        >
          International VPS Features
        </p>
        <div className="space-y-4 w-full 2xl:w-[80%]">
          <h2 className="heading2">All International VPS plans consist of</h2>
          <p className="paragraph text-justify sm:text-left">
            Get fast, secure, and globally optimized International VPS hosting
            with dedicated resources and seamless worldwide performance
          </p>
        </div>

        <div className="mt-[2rem]">
          <GsapFaq
            py={"py-0"}
            pr={"pr-0"}
            data={whyWindowVps}
            contentRefs={contentRefs}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        </div>
      </div>

      <Image
        className="object-contain h-auto w-full md:w-[60%] lg:w-[480px] xl:w-[602px] z-0"
        src={"/images/optimized/whois/automated.png"}
        alt="Windows VPS features"
        height={656}
        width={602}
      />
    </div>
  );
};

export default InternationalVpsFeats;
