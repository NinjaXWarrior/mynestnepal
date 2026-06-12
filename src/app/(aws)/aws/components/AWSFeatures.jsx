"use client";

import ReusableGridFAQ from "@/components/reusables/GridFAQ";

const FEATURES_DATA = [
  {
    headline: "Expert AWS-Certified Professionals",
    description:
      "Our team holds AWS certifications including Solutions Architect, Developer, and SysOps Administrator. We stay updated on the latest AWS services and best practices so your infrastructure is always modern, secure, and cost-optimized.",
  },
  {
    headline: "Scalability and Efficiency",
    description:
      "Traditional servers force you to pay for capacity you might never use. AWS changes that. Your infrastructure grows automatically during traffic spikes and scales down during quiet periods. You pay only for what you actually use.",
  },
  {
    headline: "Global Infrastructure with Local Support",
    description:
      "Deploy your applications across AWS regions worldwide. Users in Nepal, India, Europe, or anywhere get low latency. And you get local support from Nest Nepal in your time zone.",
  },
  {
    headline: "Client-Centric Approach",
    description:
      "Every business is different. We take time to understand your specific needs, challenges, and growth plans. We build a customized AWS environment that fits your budget and scales on your timeline.",
  },
  {
    headline: "Cost-Effective Cloud Solutions",
    description:
      "Stop guessing which AWS services you need and overpay for ones you do not use. We design simple, cost-effective cloud solutions tailored to your specific business needs. From migration to daily management, we are with you at every step with certified expertise and local support.",
  },
];

const AWSFeatures = () => {
  return (
    <ReusableGridFAQ
      title="Scale your enterprise with AWS services built for growth."
      desc="Explore the AWS capabilities that help your team scale, collaborate, and deliver more reliable cloud experiences."
      data={FEATURES_DATA}
      titleClassName="font-medium text-[#F18C46] text-[36px] leading-[54px] bg-white z-[99] "
      faqTitleClassName="text-[#F18C46]"
      buttonText="Get Started"
      buttonClassName={"bg-[#F18C46]"}
    />
  );
};

export default AWSFeatures;
