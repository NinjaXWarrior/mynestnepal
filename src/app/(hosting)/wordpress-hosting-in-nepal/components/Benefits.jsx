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
          title2="of Wordpress Hosting"
          description="Get top-tier performance, enhanced security, and reliable 24/7 support for your WordPress site, providing a seamless and protected online experience for your visitors."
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
    title: "Enhanced Security Features",
    description: `Protect your Website with advanced security, including updates, firewalls, and malware scanning.`,
    icon: "/images/wordpress/i4.png",
  },
  {
    title: "Cost-Effective Plans",
    description: `Benefit from affordable hosting plans offering high-quality performance and excellent value for your investment.`,
    icon: "/images/web-hosting/i8.png",
  },
  {
    title: "Scalable Resources",
    description: `Easily scale hosting resources with flexible adjustments to handle growing traffic and data needs.`,
    icon: "/images/web-hosting/i9.png",
  },
  {
    title: "Reliable Uptime",
    description: `Experience minimal downtime and maximum availability with our reliable web hosting solutions, ensuring your website remains accessible to visitors around the clock.`,
    icon: "/images/wordpress/i7.png",
  },
  {
    title: " Optimized Performance ",
    description: `Experience lightning-fast loading and smooth performance with WordPress-optimized hosting.`,
    icon: "/images/wordpress/i8.png",
  },
  {
    title: " Fast Loading Speeds",
    description: `Enjoy quick page load times with optimized server performance, providing a smooth and efficient user experience that keeps visitors engaged.`,
    icon: "/images/web-hosting/i10.png",
  },
];
