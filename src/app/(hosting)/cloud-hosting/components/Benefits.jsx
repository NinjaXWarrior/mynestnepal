import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";
import BenefitsHeader from "./BenefitsHeader";

const Benefits = () => {
  return (
    <div className="container w-full mt-14 mb-16 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] text-center ">
        <BenefitsHeader
          buttonTitle="Benefits"
          title1="Benefits"
          title2="of Cloud Hosting"
          description="Maximize your website's efficiency, security, and flexibility with our innovative cloud hosting solutions. Designed for optimal performance and reliability, tailored to your specific needs."
        />
        <div className="relative grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-x-14 md:gap-y-28 mt-[60px]">
          <div className="hidden absolute top-[46%] transform -translate-y-[46%] w-full bg-[#E3E3E3] h-[2px] md:flex justify-center items-center"></div>
          {benefits.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-8 justify- items-center "
            >
              <Image
                src={item?.icon}
                width={60}
                height={60}
                className="w-[60px] h-[60px]"
              />
              <h1
                className={
                  `text-[20px] leading-[30px] font-semibold text-[#393939] ` +
                  poppinsfont
                }
              >
                {item?.title}
              </h1>
              <p
                className={
                  ` text-[18px] leading-[24px] font-[400px] text-[#707070] ` +
                  poppinsfont
                }
              >
                {item?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;

const benefits = [
  {
    title: "Limitless Scalability",
    description: `Effortlessly scale resources to handle traffic spikes and ensure a seamless user experience with cloud hosting.`,
    icon: "/images/cloud-hosting/i4.png",
  },
  {
    title: " Ironclad Security",
    description: `Enjoy advanced security with firewalls, DDoS protection, and SSL certificates for peace of mind.`,
    icon: "/images/cloud-hosting/i5.png",
  },
  {
    title: "Unmatched Reliability",
    description: `Enjoy exceptional uptime and accessibility, minimizing downtime and maximizing satisfaction with our cloud hosting.`,
    icon: "/images/cloud-hosting/i6.png",
  },
  {
    title: "Cost-Effective Efficiency",
    description: `Pay-as-you-go pricing ensures cost-effective resource use and better budget management without sacrificing performance.`,
    icon: "/images/cloud-hosting/i8.png",
  },
  {
    title: " Seamless Integration ",
    description: `Cloud hosting integrates with your tools, ensuring compatibility and a smooth workflow.`,
    icon: "/images/cloud-hosting/i9.png",
  },
  {
    title: "Future-Proof Technology",
    description: `Stay current with cutting-edge technology and continuous updates in cloud hosting.`,
    icon: "/images/cloud-hosting/i7.png",
  },
];
