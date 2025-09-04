import React from "react";
import { Rocket, ThumbsUp, Users } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { dmsansfont } from "@/components/font/dmsans";
import Button from "@/components/reusables/Button";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";

const coreValuesData = [
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "At Nest Nepal, you’ll drive innovation, experiment with new ideas, and help shape the future of Nepal’s tech ecosystem.",
  },
  {
    icon: ThumbsUp,
    title: "Meaningful Work",
    description:
      "Contribute to projects that make a real difference. Every role at Nest Nepal allows you to create impact through technology and innovation.",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description:
      "Your work at Nest Nepal contributes to initiatives that positively impact society beyond the workplace.",
  },
];

const statsData = [
  { number: "2020", label: "Year founded" },
  { number: "15k+", label: "Websites Hosted" },
  { number: "10k+", label: "Customers Served" },
];

const CoreValues = () => {
  return (
    <section className="container py-8 sm:py-12 lg:py-20">
      <div className="text-center">
        <h2 className={"font-extrabold sm:leading-[64px] text-[22px] sm:text-2xl md:text-4xl lg:text-[50px] text-black "+ montserratfont}>
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-10 sm:mt-12 gap-8 sm:gap-10 ">
          {coreValuesData.map(({ icon: Icon, title, description }, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="bg-[#0073FF] rounded-full p-4 sm:p-5 mb-4">
                <Icon className="text-white w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl text-[#12141D] " +
                  poppinsfont
                }
              >
                {title}
              </h3>
              <p
                className={
                  "font-normal text-sm sm:text-base md:text-lg text-[#12141D] mt-4 max-w-[400px] mx-auto " +
                  dmsansfont
                }
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center flex-col sm:flex-row gap-4 mt-10 sm:mt-12 mb-10 sm:mb-16">
        <Button
          href="#application"
          className="bg-gradient-to-r from-[#0073FF] to-[#4396FB] text-white"
        >
          View Open Positions
        </Button>
        <Button href="/about" className="border-[2px] border-[#2989FD] text-[#0777FF]">
          About Nest Nepal
        </Button>
      </div>

      <div className="max-w-7xl mx-auto bg-white shadow-[0px_4px_21px_0px_#00000024] rounded-2xl py-4 md:py-8 lg:py-16 px-6 text-center">
        <div className="relative max-w-[785px] mx-auto">
          <h3
            className={
              "font-extrabold text-[22px] sm:text-2xl md:text-4xl lg:text-[50px] sm:leading-[63px] text-black mb-6 sm:mb-8 " +
              montserratfont
            }
          >
            Top Cloud & Hosting Provider
          </h3>
          <div className="absolute -bottom-3 right-0 hidden md:flex">
            <Image
              src="/images/optimized/career/provider.png"
              alt="Top Cloud & Hosting Provider"
              width={222}
              height={100}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 md:py-12">
          {statsData.map(({ number, label }, index) => (
            <div key={index}>
              <p
                className={
                  "font-bold text-[22px] sm:text-2xl md:text-4xl lg:text-[50px] text-black " +
                  montserratfont
                }
              >
                {number}
              </p>
              <p
                className={
                  "font-medium text-base sm:text-xl md:text-2xl text-black mt-2 " +
                  poppinsfont
                }
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
