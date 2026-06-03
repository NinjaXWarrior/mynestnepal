import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";
import "../index.css";

const Benefits = () => {
  const services = [
    {
      title: "Effortless Cloud Migration",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon.svg",
    },
    {
      title: "Tailored Cloud Architecture",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon1.svg",
    },
    {
      title: "Data Insights and Analytics",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon2.svg",
    },
    {
      title: "DevOps and Automation",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon3.svg",
    },
    {
      title: "Industry-Grade Security",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon4.svg",
    },
    {
      title: "Managed Cloud Services",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
      image: "/revamp/google/icon5.svg",
    },
  ];

  return (
    <div className="relative container p-10">
      <div className="gradient-bg-gsuite p-10 rounded-2xl">
        <div className="flex flex-col justify-center items-center md:pb-12">
          <h2
            className={
              "text-start md:text-center font-semibold text-[22px] sm:text-3xl lg:text-[44px] sm:leading-[40px] lg:leading-[52px] text-[#FFFFFF] max-w-[600px] "
            }
          >
            Business Benefits
          </h2>
          <p className="text-[#3F3F3F] max-w-xl text-center">
            Consolidate your apps into one secure suite. Get helpful,
            personalized AI-first apps for work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12">
          {services.map((data, index) => (
            <div
              key={index}
              className=" flex flex-col justify-center items-center py-8"
            >
              <div className="w-full flex flex-col md:items-center ">
                <div>
                  <div className="h-12 w-12 rounded-full flex justify-center items-center">
                    <Image
                      src={data.image}
                      height={28}
                      width={28}
                      alt="google image"
                      className="h-12 w-12"
                    />
                  </div>
                  <p
                    className={"font-medium text-lg leading-6 text-black py-4 "}
                  >
                    {data.title}
                  </p>
                  <p
                    className={
                      "font-[400] text-sm sm:text-base leading-5 text-[#3F3F3F] max-w-sm "
                    }
                  >
                    {data.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Benefits;
