"use client";

const AWS_FEATURES = [
  {
    question:"Certified Professionals",
    answer:"Our certified cloud experts optimize your AWS infrastructure with resource planning and secure network setup for growth. "
  },
  {
    question:"Cloud Migration Setup",
    answer:"We manage the migration of your business databases to AWS, ensuring safe data transfer and a smooth transition. "
  },
  {
    question:"Local Technical Support",
    answer:"Our expert support team quickly resolves any technical issues to ensure your systems remain secure and reliable, with dedicated 24/7 local support."
  },{
    question:"Local Payment in NPR",
    answer:"Pay for AWS services in NPR, bypass international transaction fees, avoid dollar card limitations, and enjoy hassle free local billing."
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
      title={<>Why Choose Nest Nepal for <br className="hidden lg:block"/> AWS Service?</>}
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
              lineColor="bg-[#F47E32]"
            />
          </div>

          <div className="space-y-6 lg:sticky lg:top-0 ">
            <Image
            src={ImageData.aws.whyChoose}
            height={1000}
            width={550}
            alt="why choose"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
