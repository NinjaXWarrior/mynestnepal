// https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783732/Frame_2147233023-1_ccevfa.webp

"use client";

const NORDVPN_FEATURES = [
  {
    question: "Genuine NordVPN Licenses",
    answer: "We deliver authentic NordVPN premium licenses with complete features, ensuring reliable, fully supported protection without ever using any cracked software or fake activation keys."
  }, {
    question: "Easy Device Setup",
    answer: "Our expert team completely configures NordVPN on your Windows, Mac, Android, iOS, or router. Get fully protected, fast, and enjoy secure browsing without technical hassle."
  }, {
    question: "Flexible Payment in NPR",
    answer: "Purchase NordVPN subscriptions using local payment methods like eSewa, Khalti, Fonepay, and direct bank transfers. Pay in Nepali Rupees without worrying about international card fees."
  },
  {
    question: " 24/7 Local Support in Nepal",
    answer: "Our support team is available 24/7 in Nepali and English. Whether you need urgent help with setup, technical troubleshooting, or renewals, we are always here to assist."
  }
]

import GsapFaq from "@/components/reusables/GsapFaq";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose Nest Nepal for <br className="hidden lg:block" /> Your NordVPN Services?</>}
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
              lineColor="bg-[#0078D4]"
            />
          </div>

          <div className="space-y-6 lg:sticky lg:top-0 ">
            <Image
              src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1781784107/Frame_2147232592-1_kkeqnq.webp"}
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


