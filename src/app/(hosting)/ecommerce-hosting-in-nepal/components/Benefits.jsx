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
          title2="of Ecommerce Hosting"
          description="Maximize your website's efficiency, security, and flexibility with our innovative cloud hosting solutions. Designed for optimal performance and reliability, tailored to your specific needs."
        />
        <div className="relative grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-x-14 md:gap-y-28 mt-[60px]">
          <div className="hidden absolute top-[50%] transform -translate-y-[46%] w-full bg-[#E3E3E3] h-[2px] md:flex justify-center items-center"></div>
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
    title: "Focus on growing business",
    description: `Leverage E-Commerce Hosting for Scalable Growth and Enhanced Business Performance`,
    icon: "/images/cloud-hosting/i4.png",
  },
  {
    title: "  Enhanced Security",
    description: `Secure e-commerce with SSL, firewalls, and updates to protect customer data and build trust.`,
    icon: "/images/cloud-hosting/i5.png",
  },
  {
    title: "Unmatched Reliability",
    description: `High uptime guarantees in e-commerce hosting keep your store online and protect against revenue loss.`,
    icon: "/images/cloud-hosting/i6.png",
  },
  {
    title: "Cost-Effective Efficiency",
    description: `E-commerce hosting reduces costs with budget-friendly plans and resource-based pricing.`,
    icon: "/images/cloud-hosting/i8.png",
  },
  {
    title: " Scalability",
    description: `Scale your e-commerce hosting resources to handle traffic spikes and maintain performance.`,
    icon: "/images/cloud-hosting/i9.png",
  },
  {
    title: "Future-Proof Technology",
    description: `Stay current with cutting-edge technology and continuous updates in  E-commerce hosting.`,
    icon: "/images/cloud-hosting/i7.png",
  },
];
