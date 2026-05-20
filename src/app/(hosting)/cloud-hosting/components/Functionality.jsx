import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  const features = [
    {
      title: "Easy Upgrade Option",
      description:
        "Nest Nepal’s easy upgrade option offers seamless, user-friendly enhancements for a better living experience.",
      icon: "/images/optimized/cloud-hosting/grid1.png",
      width: 286,
      height: 198,
    },
    {
      title: "24/7 Network Security",
      description:
        "Nest Nepal ensures 24/7 network security for robust protection and uninterrupted connectivity in your home.",
      icon: "/images/optimized/cloud-hosting/grid2.png",
      width: 316,
      height: 252,
    },
    {
      title: "Lightspeed Network Server",
      description:
        "Lightspeed Network Server delivers blazing-fast performance, with seamless connectivity for users.",
      icon: "/images/optimized/cloud-hosting/grid3.png",
      width: 230,
      height: 271,
    },
    {
      title: "Free SSL Certificate",
      description:
        "Enjoy a secure online experience with Nest Nepal’s free SSL certificates for encrypted, trustworthy connections.",
      icon: "/images/optimized/cloud-hosting/grid4.png",
      width: 320,
      height: 190,
    },
    {
      title: "Daily Automated Backups",
      description:
        "Nest Nepal’s daily automated backups guarantee data security, providing peace of mind for seamless recovery.",
      icon: "/images/optimized/cloud-hosting/grid5.png",
      width: 380,
      height: 199,
    },
    {
      title: "Installation of 150+ Apps",
      description:
        "Nest Nepal simplifies tech with a 1-click install, offering over 150 free apps for instant functionality.",
      icon: "/images/optimized/cloud-hosting/grid6.png",
      width: 335,
      height: 268,
    },
  ];
  return (
    <div>
      <section className="container py-12">
        <div className="text-center pb-12">
          <h2
            className={
              "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center" +
              montserratfont
            }
          >
            All{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#2246EE] to-[#4969FF]">
              Cloud Hosting
            </span>{" "}
            plans consist of
          </h2>
          <h3
            className={
              "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
              poppinsfont
            }
          >
            Get all these features with our cloud hosting plans.
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-[#FFFFFFE5] to-[#FFFFFF00] border-[1px] border-[#E9E9E9] p-6 rounded-2xl flex flex-col justify-between"
            >
              <div className="">
                <p
                  className={
                    "font-semibold text-lg sm:text-xl leading-8 " + poppinsfont
                  }
                >
                  {feature.title}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] max-w-[320px] mt-2 " +
                    dmsansfont
                  }
                >
                  {feature.description}
                </p>
              </div>

              <div className="flex justify-center items-center">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={feature.width}
                  height={feature.height}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Functionality;
