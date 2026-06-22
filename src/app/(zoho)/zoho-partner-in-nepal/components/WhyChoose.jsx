"use client";

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

const AWS_FEATURES = [
  {
    question: " Free Migration",
    answer: "Switch to Zoho with free migration support, including secure data transfer, user enrollment, and system configuration with minimal downtime."
  },
  {
    question: "Tailored Implementation",
    answer: "Implement Zoho solutions customized to your business processes, with expert setup, customization, and configuration to maximize efficiency."
  },
  {
    question: " Local Payment Support",
    answer: "Purchase Zoho licenses through convenient local payment methods, including eSewa, Khalti, Fonepay, and bank transfers with local billing assistance."
  },
  {
    question: "24/7 Nepali Support",
    answer: "Get reliable 24/7 support from a local Nepali team for setup, troubleshooting, user management, and periodic Zoho platform assistance."
  }
];

const WhyChoose = () => {
  return (
    <ReusableGridFAQ
      title={
        <>
          Why Choose <span className="text-[#0B5CFF]">Nest Nepal</span> for <br className="hidden lg:block" /> Your Zoho Solutions?
        </>
      }
      data={AWS_FEATURES}
      titleClassName="font-bold text-gray-900 text-3xl md:text-4xl lg:text-[42px] leading-[1.2] tracking-tight bg-transparent"
      faqTitleClassName="text-gray-900"
    />
  );
};

export default WhyChoose;

function ReusableGridFAQ({
  title,
  data,
  titleClassName,
  faqTitleClassName,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  return (
    <section className="w-full text-zinc-900 py-8 md:py-14 sm:px-8 lg:px-16">
      <div className="container mx-auto">
        {/* Changed items-center to items-start so sticky sidebar works perfectly */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left Column: Sticky Visual Container */}
          <div className="w-full lg:sticky lg:top-10 space-y-6">
            <div className="w-full aspect-video lg:aspect-square bg-gray-100 shadow max-w-[500px] mx-auto flex justify-center items-center rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="50" height="60" viewBox="0 0 79 91" fill="none" className="w-12 h-12 md:w-16 md:h-16">
                <path d="M78.1655 45.128L-0.000118691 90.257L-0.000114746 -0.000953276L78.1655 45.128Z" fill="#D9D9D9" />
              </svg>
            </div>
          </div>

          {/* Right Column: Text and Accordion */}
          <div className="w-full space-y-8">
            <h2 className={cn(titleClassName)}>{title}</h2>
            <GsapFaq
              py="py-2"
              pr="pr-0"
              data={data}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName={cn("!text-[#1C1C1C]", faqTitleClassName)}
              lineColor="bg-[#0078D4]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}