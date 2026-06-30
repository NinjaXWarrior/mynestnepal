"use client";

const MICROSOFT_FEATURES = [
  {
    question: "Microsoft Licensing & Solutions",
    answer:
      "Access genuine Microsoft 365, Azure, Copilot, Power BI, and enterprise licensing solutions tailored to your business needs, budget, and future growth plans.",
  },
  {
    question: "Expert Setup & Local Support",
    answer:
      "Receive expert assistance for deployment, migration, user management, and ongoing optimization with reliable 24/7 local support whenever you need help.",
  },
  {
    question: "Seamless Cloud Migration",
    answer:
      "Transition smoothly from Google Workspace, legacy email, or on-premise servers to Microsoft cloud with zero data loss and minimal downtime.",
  },
  {
    question: "Localized Billing & Easy Payments",
    answer:
      "Skip foreign currency limits and international card issues. Pay for Microsoft licenses in NPR with eSewa, Khalti, or direct bank transfer.",
  },
];

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

const MicrosoftFeatures = () => {
  return (
    <ReusableGridFAQ
      title={
        <>
          Why Choose <span className="text-[#0067B8]">Nest Nepal</span> for
          <br className="hidden lg:block" />
          Your Microsoft Solutions?
        </>
      }
      data={MICROSOFT_FEATURES}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[46px] bg-white z-[99]"
      faqTitleClassName="text-[#F18C46]"
      buttonText="Learn More"
      buttonClassName="bg-[#F18C46] hover:bg-[#F18C46]"
    />
  );
};

export default MicrosoftFeatures;

function ReusableGridFAQ({ title, data, titleClassName, faqTitleClassName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  return (
    <section className="w-full text-zinc-900 py-8 md:py-12 sm:px-8 lg:px-16">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-6 bg-gray-100 w-full rounded-2xl min-h-90 lg:sticky lg:top-0"></div>

          <div className="w-full space-y-8">
            <h2 className={cn(titleClassName, "bg-transparent!")}>{title}</h2>

            <GsapFaq
              py="py-1.5"
              pr="pr-0"
              data={data}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName={cn("text-[#1C1C1C]!", faqTitleClassName)}
              lineColor="bg-[#0078D4]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
