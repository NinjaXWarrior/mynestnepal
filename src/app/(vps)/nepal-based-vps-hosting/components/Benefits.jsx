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
          title2="of VPS Hosting"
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
                alt={item?.title}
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
    title: "Quick Deployment",
    description: `Accelerate Your Projects with Fast Development Solutions for Swift and Efficient Results`,
    icon: "/images/vps/i1.png",
  },
  {
    title: " Dedicated IP Address",
    description: `Improve Email Deliverability and Security with a Dedicated IP Address`,
    icon: "/images/vps/i2.png",
  },
  {
    title: "Full Control and Customization",
    description: `Root or administrative access allows for extensive customization and control over server settings and configurations.`,
    icon: "/images/vps/i3.png",
  },
  {
    title: "Cost-Effective Efficiency",
    description: `Offers a middle ground between the affordability of shared hosting and the performance of dedicated hosting.`,
    icon: "/images/cloud-hosting/i8.png",
  },
  {
    title: " Dedicated Resources",
    description: `Unlike shared hosting, VPS provides dedicated resources, ensuring that your performance is not affected by other users.`,
    icon: "/images/cloud-hosting/i9.png",
  },
  {
    title: "Automated Backups",
    description: `VPS hosting offers automated backup solutions, ensuring data protection and easy recovery.`,
    icon: "/images/vps/i4.png",
  },
];
