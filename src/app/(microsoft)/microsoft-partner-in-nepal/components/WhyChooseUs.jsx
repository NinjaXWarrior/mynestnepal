"use client";

const AWS_FEATURES = [
  {
    question: "Microsoft Licensing & Solutions",
    answer: "Access genuine Microsoft 365, Azure, Copilot, Power BI, and enterprise licensing solutions tailored to your business needs, budget, and future growth plans.  "
  },
  {
    question: "Expert Setup & Local Support",
    answer: "Receive expert assistance for deployment, migration, user management, and ongoing optimization with reliable 24/7 local support whenever you need help. "
  },
  {
    question: "Seamless Cloud Migration",
    answer: "Transition smoothly from Google Workspace, legacy email, or on-premise servers to Microsoft cloud with zero data loss and minimal downtime."
  }, {
    question: "Localized Billing & Easy Payments",
    answer: "Skip foreign currency limits and international card issues. Pay for Microsoft licenses in NPR with eSewa, Khalti, or direct bank transfer."
  }
]

import GsapFaq from "@/components/reusables/GsapFaq";
import { ImageData } from "@/images/cloudinary";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose <span className="text-[#0067B8]">Nest Nepal</span> for <br className="hidden  lg:block" /> Your Microsoft Solutions?</>}
      data={AWS_FEATURES}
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 lg:sticky lg:top-0 w-full h-full ">
            <div className="w-full h-full bg-gray-100 shadow max-w-xl flex justify-center items-center min-w-lg rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="79" height="91" viewBox="0 0 79 91" fill="none">
                <path d="M78.1655 45.128L-0.000118691 90.257L-0.000114746 -0.000953276L78.1655 45.128Z" fill="#D9D9D9" />
              </svg>
            </div>
          </div>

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
              lineColor="bg-[#0078D4]"
            />
          </div>


        </div>
      </div>
    </section>
  );
}
