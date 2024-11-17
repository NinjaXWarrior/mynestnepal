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
    title: "Enhanced Security Features",
    description: `Protect your WordPress site with advanced security, including updates, firewalls, and malware scanning.`,
    icon: "/images/wordpress/i4.png",
  },
  {
    title: "Regular Backups & Restores",
    description: `Keep your content safe with automatic daily backups and easy restore options. Ensure your data is always secure and recoverable in case of any issues.`,
    icon: "/images/wordpress/i5.png",
  },
  {
    title: "Enhanced SEO Performance",
    description: `Boost SEO with optimized hosting for faster page speed and improved site performance.`,
    icon: "/images/wordpress/i6.png",
  },
  {
    title: "Reliable Uptime Guarantees",
    description: `Enjoy exceptional uptime and consistent performance with our reliable hosting for a dependable online experience.`,
    icon: "/images/wordpress/i7.png",
  },
  {
    title: " Optimized Performance ",
    description: `Experience lightning-fast loading and smooth performance with WordPress-optimized hosting.`,
    icon: "/images/wordpress/i8.png",
  },
  {
    title: "Simplified Management",
    description: `Effortlessly manage your WordPress site with user-friendly tools and intuitive controls for streamlined operations.`,
    icon: "/images/wordpress/i9.png",
  },
];
