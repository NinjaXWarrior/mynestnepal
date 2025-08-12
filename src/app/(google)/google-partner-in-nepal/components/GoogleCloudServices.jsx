import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const GoogleCloudServices = () => {
  const services = [
    {
      title: "Effortless Cloud Migration",
      description:
        "Seamlessly transition to Google Cloud with minimal disruption, ensuring data integrity and a smooth transfer of services.",
      image: "/images/optimized/google-partner/gp1.png",
    },
    {
      title: "Tailored Cloud Architecture",
      description:
        "Customized cloud infrastructures that are aligned with your business goals, ensuring optimal performance, scalability, and security.",
      image: "/images/optimized/google-partner/gp2.png",
    },
    {
      title: "Data Insights and Analytics",
      description:
        "Unlock the power of your data with advanced analytics, enabling informed decision-making and driving business growth with insights.",
      image: "/images/optimized/google-partner/gp3.png",
    },
    {
      title: "DevOps and Automation",
      description:
        "Best practices to streamline development and operational processes, increasing efficiency and reducing time-to-market with automated solutions.",
      image: "/images/optimized/google-partner/gp4.png",
    },
    {
      title: "Industry-Grade Security",
      description:
        " Protect your data and applications with robust, enterprise-grade security features, including encryption, access control, and threat detection.",
      image: "/images/optimized/google-partner/gp5.png",
    },
    {
      title: "Managed Cloud Services",
      description:
        "Management of your Google Cloud environment, providing proactive monitoring, maintenance, and support to ensure optimal performance.",
      image: "/images/optimized/google-partner/gp6.png",
    },
  ];

  return (
    <div className="bg-[#2C77F4] relative">
      <div className="container py-12">
        <div className="flex flex-col justify-center items-center md:pb-20">
          <h2
            className={
              "text-start md:text-center font-[700] text-[22px] sm:text-3xl lg:text-[44px] sm:leading-[40px] lg:leading-[52px] text-[#FFFFFF] max-w-[600px] " +
              poppinsfont
            }
          >
            What’s included in our Google Cloud Services?
          </h2>
        </div>
        <div className="hidden xl:flex absolute left-20 top-32">
          <Image
            src="/images/optimized/google-partner/orange.png"
            height={100}
            width={70}
            alt=""
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((data, index) => (
            <div
              key={index}
              className=" flex flex-col justify-center items-center py-8"
            >
              <div className="w-full flex flex-col md:items-center ">
                <div>
                  <div className="h-16 w-16 rounded-full bg-white flex justify-center items-center">
                    <Image
                      src={data.image}
                      height={28}
                      width={28}
                      alt="google image"
                    />
                  </div>
                  <p
                    className={
                      "font-[700] text-lg leading-6 text-[#FAFAFA] py-4 " +
                      poppinsfont
                    }
                  >
                    {data.title}
                  </p>
                  <p
                    className={
                      "font-[400] text-sm sm:text-base leading-5 text-[#FAFAFA] max-w-sm " +
                      dmsansfont
                    }
                  >
                    {data.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden xl:flex absolute right-[10%] bottom-0">
          <Image
            src="/images/optimized/google-partner/yellow.png"
            height={87}
            width={68}
            alt=""
          />
        </div>
        <div className="hidden xl:flex absolute right-0 top-[20%]">
          <Image
            src="/images/optimized/google-partner/whitecircle.png"
            height={120}
            width={120}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default GoogleCloudServices;
