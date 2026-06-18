// https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783732/Frame_2147233023-1_ccevfa.webp

"use client";


import { AWS_FEATURES_PAGE_DATA } from "@/app/(aws)/aws-partner-in-nepal/constant";
import GsapFaq from "@/components/reusables/GsapFaq";
import { ImageData } from "@/images/cloudinary";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose Nest Nepal as <br className="hidden lg:block"/> Your AWS Partner</>}
      desc={AWS_FEATURES_PAGE_DATA.desc}
      data={AWS_FEATURES_PAGE_DATA.features}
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
  desc,
  data,
  titleClassName,
  buttonClick,
  buttonText,
  buttonClassName,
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
              data={faqData}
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


