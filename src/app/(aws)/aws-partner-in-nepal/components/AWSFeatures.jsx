"use client";

import ReusableGridFAQ from "@/components/reusables/GridFAQ";
import { AWS_FEATURES_PAGE_DATA } from "../constant";

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={AWS_FEATURES_PAGE_DATA.title}
      desc={AWS_FEATURES_PAGE_DATA.desc}
      data={AWS_FEATURES_PAGE_DATA.features}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[46px] bg-white z-[99] "
      faqTitleClassName="text-[#F18C46]"
      buttonText="Get Started"
      buttonClassName={"bg-[#F18C46] hover:bg-[#F18C46]"}
    />
  );
};

export default AWSFeatures;
