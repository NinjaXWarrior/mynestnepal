import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Damion } from "next/font/google";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  const vpsFeatures = [
    {
      title: "Full Administrator Access",
      description:
        "Complete control over your server environment, allowing custom installations and configurations.",
      icon: "/images/optimized/window-vps/grid1.png",
      width: 465,
      height: 254,
      className: "",
    },
    {
      title: "Windows Server OS Options",
      description:
        "Choose from multiple Windows Server versions to match your software and application needs.",
      icon: "/images/optimized/window-vps/grid2.png",
      width: 280,
      height: 240,
      className: "flex items-center justify-center",
    },
    {
      title: "Advanced Security Framework",
      description:
        "Advanced protection protocols in place to safeguard against cyber threats & access.",
      icon: "/images/optimized/window-vps/grid3.png",
      width: 420,
      height: 204,
    },
    {
      title: "Flexible Resource Allocation",
      description:
        "Easily upgrade your RAM, CPU, or storage as your business grows without downtime.",
      icon: "/images/optimized/window-vps/grid4.png",
      width: 465,
      height: 245,
    },
    {
      title: "Dedicated IPv4 Address",
      description:
        "Better SEO ranking, reliable email delivery, and multiple websites hosting capabilities.",
      icon: "/images/optimized/window-vps/grid5.png",
      width: 314,
      height: 204,
    },
    {
      title: "High-Speed Connectivity",
      description:
        "1 Gbps network speed ensures rapid data transfer and efficient performance.",
      icon: "/images/optimized/window-vps/grid6.png",
      width: 400,
      height: 254,
    },
  ];

  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] " +
            montserratfont
          }
        >
          Why Choose Our Windows VPS Hosting?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base md:text-xl leading-6 sm:leading-[100%] text-[#242424] mt-3 sm:mt-5 " +
            dmsansfont
          }
        >
          All of our Windows VPS Hosting plans have the following features
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {vpsFeatures.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-[0px_4px_21px_2px_#00000014;] flex flex-col justify-between"
          >
            <div className="w-full flex items-center justify-center h-full">
              <Image
                src={feature.icon}
                width={feature.width}
                height={feature.height}
                alt={feature.title}
                className={feature.className}
              />
            </div>
            <div className="flex flex-col items-center p-6">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-[130%] text-center " + poppinsfont
                }
              >
                {feature.title}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] text-center pt-2 " +
                  dmsansfont
                }
              >
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Functionality;
