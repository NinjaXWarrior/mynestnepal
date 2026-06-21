"use client";


const GOOGLEFEATURES = [{
  question:"Certified Google Expertise",
  answer:"Our team helps businesses utilize Google productivity tools to enhance efficiency, improve communication, and enable secure, scalable digital collaboration. "
},{
  question:"Complete Migration Support",
  answer:"Nest Nepal manages the entire transition, from initial setup and data transfers to user onboarding, ensuring zero data loss and minimal operational disruption. "
},{
  question:"Flexible Payment Methods ",
  answer:"Purchase Google Workspace licenses using convenient regional payment gateways, including eSewa, Khalti, Fonepay, and local bank transfers. "
},{
  question:"24/7 Nepali Support",
  answer:"Responsive local support is available for troubleshooting and optimization, ensuring smooth operations aligned with the corporate needs of Nepali businesses. "
}]

import GsapFaq from "@/components/reusables/GsapFaq";
import { ImageData } from "@/images/cloudinary";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRef, useState } from "react";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={<>Why Choose Nest Nepal for <br className="hidden lg:block"/>  Your Google Services ? </>}
      data={GOOGLEFEATURES}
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



  return (
    <section className="w-full  text-zinc-900 py-8 md:py-12  sm:px-8 lg:px-16  ">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="space-y-6 bg-gray-100 w-full h-full rounded-2xl minh-90 lg:sticky lg:top-0 ">
            {/* <Image
            src={ImageData.aws.whyChoose}
            height={1200}
            width={600}
            alt="why choose"
            /> */}
          </div>
          <div className="w-full space-y-8">
            <h2 className={cn(titleClassName, "bg-transparent!")}>{title}</h2>
            <GsapFaq
              py="py-1.5"
              pr="pr-0"
              data={data}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName={cn(" text-[#1C1C1C]! ", faqTitleClassName)}
            />
          </div>


        </div>
      </div>
    </section>
  );
}
