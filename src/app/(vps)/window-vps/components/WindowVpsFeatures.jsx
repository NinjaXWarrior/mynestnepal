"use client";
import GsapFaq from "@/components/reusables/GsapFaq";
import Image from "next/image";
import { useRef, useState } from "react";

const WindowVpsFeatures = () => {
  const whyWindowVps = [
    {
      question: "Full Administrator Access",
      answer: `Complete control over your server environment, allowing custom installations and configurations perfect for managed Windows VPS.`,
    },
    {
      question: "Windows Server OS Options",
      answer: ` Choose from multiple Windows Server versions to match your software and application needs part of SSD Windows VPS hosting.`,
    },
    {
      question: "Advanced Security Framework",
      answer: `Advanced protection protocols to safeguard against cyber threats and unauthorized access trusted secure Windows VPS hosting.`,
    },
    {
      question: "Flexible Resource Allocation",
      answer: `Easily upgrade RAM, CPU, or storage as your business grows without downtime—ideal for scalable Windows VPS hosting for growing websites.`,
    },
    {
      question: "Dedicated IPv4 Address",
      answer: `  Improve SEO ranking, reliable email delivery, and host multiple websites included in our Windows VPS hosting with full root access plans.`,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  return (
    <div className="container flex flex-col lg:flex-row gap-[50px] 2xl:gap-22 justify-between items-start mb-[4rem] md:mb-[7rem]">
      <div className="lg:flex-1 space-y-4">
        <p
          className="text-[#3174f0] px-3 py-1 text-[14px]  w-fit rounded-full"
          style={{ background: `#E8F0FF` }}
        >
          Windows VPS Hosting
        </p>
        <div className="space-y-4 w-full 2xl:w-[80%]">
          <h2 className="heading2">All Window VPS Plan consists of</h2>
          <p className="paragraph">
            All of our Windows VPS hosting plans come with powerful features to give you full control, security, and performance.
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

export default WindowVpsFeatures;
