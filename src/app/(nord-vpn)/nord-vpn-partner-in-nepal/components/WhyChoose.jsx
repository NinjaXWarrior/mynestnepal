// https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783732/Frame_2147233023-1_ccevfa.webp

"use client";

const NORDVPN_FEATURES = [
  {
    question:"Enterprise-Grade Encryption & Privacy",
    answer:"NordVPN protects your data with AES-256 encryption, a strict no-logs policy, and advanced security features like Threat Protection that blocks trackers and malware. "
  },{
    question:"Secure Remote Access for Teams",
    answer:"Give your employees safe access to company resources from anywhere. NordVPN creates encrypted tunnels for remote work, ensuring sensitive business data."
  },{
    question:" Local Setup with Global Reach",
    answer:"Our team handles the technical setup while you get instant access to NordVPN's global network of over 9k servers in 130+ countries with 24/7 local support whenever you need help."
  },
  {
    question:"Localized Billing & Flexible Payments",
    answer:"Bypass international payment hassles and dollar-card limits. Pay for NordVPN in NPR using eSewa, Khalti, or direct bank transfer."
  }
]

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose Nest Nepal as <br className="hidden lg:block"/> Your AWS Partner</>}
      data={NORDVPN_FEATURES}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[46px] bg-white z-[99] "
      faqTitleClassName="text-[#F18C46]"
      buttonText="Learn More"
      buttonClassName={"bg-[#F18C46] hover:bg-[#F18C46]"}
    />
  );
};

export default AWSFeatures;




 function ReusableGridFAQ({
  title,
  data,
  titleClassName,
 
  faqTitleClassName,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  const faqData = data.map((feature) => ({
    question: feature.headline,
    answer: feature.description,
  }));

  return (
    <section className="w-full  text-zinc-900 py-8 md:py-12  sm:px-8 lg:px-16  ">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          <div className="w-full space-y-8">
            <h2 className={cn(titleClassName, "bg-transparent!")}>{title}</h2>
            <GsapFaq
              py="py-2"
              pr="pr-0"
              data={data}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName={cn(" text-[#1C1C1C]! ", faqTitleClassName)}
            />
          </div>

          <div className="space-y-6 lg:sticky lg:top-0 ">
            <Image
            src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781784107/Frame_2147232592-1_kkeqnq.webp"}
            height={1200}
            width={600}
            alt="why choose"
            />
          </div>

        </div>
      </div>
    </section>
  );
}


