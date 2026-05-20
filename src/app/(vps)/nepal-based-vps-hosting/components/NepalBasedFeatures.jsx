"use client";
import GsapFaq from "@/components/reusables/GsapFaq";
import Image from "next/image";
import { useRef, useState } from "react";

const NepalBasedFeatures = () => {
  const whyWindowVps = [
    {
      question: "Effortless Migration",
      answer: `Assistance with migrating your existing website or application to Nest Nepal’s VPS hosting in Nepal, making setup quick and hassle-free.`,
    },
    {
      question: "Linux Operating Systems ",
      answer: `Support for multiple Linux distributions to meet diverse application needs ideal for high-performance VPS hosting.`,
    },
    {
      question: "Branded Email Services",
      answer: `Set up professional email addresses for your domain with managed VPS hosting included.`,
    },
    {
      question: " Scalable Plans & Resources",
      answer: `Offers a range of plans and dedicated resources to grow with your business perfect for scalable VPS hosting for growing businesses.
`,
    },
    {
      question: "Local Data Centers  ",
      answer: `Nepal-based servers ensure low latency and faster access for local users trusted secure VPS hosting for websites and apps.`,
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
          Nepal VPS Hosting
        </p>
        <div className="space-y-4 w-full 2xl:w-[80%]">
          <h2 className="heading2"> All Nepal Based VPS plans consist of</h2>
          <p className="paragraph text-left">
            Nepal VPS hosting with low-latency, secure, and reliable performance
            ideal for high-performance VPS hosting, local businesses, and
            websites.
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
        src={"/images/optimized/nepal-vps/loading.png"}
        alt="Windows VPS features"
        height={656}
        width={602}
      />
    </div>
  );
};

export default NepalBasedFeatures;
