"use client";

import ReusableGridFAQ from "@/components/reusables/GridFAQ";

const AWS_FEATURES_PAGE_DATA = {
  title:
    "Elevate your enterprise with scalable, enterprise-grade AWS managed services designed for sustained growth.",
  desc: "Explore the AWS capabilities that help your team scale, collaborate, and deliver more reliable cloud experiences.",
  features: [
    {
      headline: "Innovative AWS Solutions for Your Business",
      description:
        "Discover unique AWS solutions tailored to your business needs. Our innovation-driven approach ensures you stay ahead in a rapidly evolving digital landscape.",
    },
    {
      headline: "Expert AWS-Certified Professionals at Your Service",
      description:
        "Trust our team of AWS-certified experts to deliver excellence in every aspect of cloud service. Benefit from unmatched expertise to drive your business forward.",
    },
    {
      headline: "Tailored Solutions for Scalability and Efficiency",
      description:
        "Our services are not one-size-fits-all. We tailor solutions to fuel your business's scalability, ensuring efficiency without compromise.",
    },
    {
      headline: "Strategic Collaboration with AWS",
      description:
        "Gain exclusive benefits through our strategic collaboration with AWS. Enjoy a competitive edge with insights and solutions that drive your success.",
    },
    {
      headline: "Client-Centric Approach for Mutual Success",
      description:
        "Your success is our priority. Our client-centric approach aligns our services with your business goals, driving mutual success.",
    },
  ],
};

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title={AWS_FEATURES_PAGE_DATA.title}
      desc={AWS_FEATURES_PAGE_DATA.desc}
      data={AWS_FEATURES_PAGE_DATA.features}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[54px] bg-white z-[99] "
      faqTitleClassName="text-[#F18C46]"
      buttonText="Get Started"
      buttonClassName={"bg-[#F18C46]"}
    />
  );
};

export default AWSFeatures;
