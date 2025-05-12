"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";

const NewOurPlans = () => {
  const plans = [
    {
      bgImage: "/images/optimized/home/background1.png",
      icon: "/images/optimized/home/plan1.png",
      title: "Reseller Solutions",
      description:
        "Launch your brand with customizable white-labeled reseller hosting packages.",
      buttonColor: "text-[#F58B37] border-[#F68C38]",
      hover: "hover:bg-[#F68C38]",
    },
    {
      bgImage: "/images/optimized/home/background2.png",
      icon: "/images/optimized/home/plan2.png",
      title: "Cloud Solutions",
      description:
        "Empower your business with advanced cloud solutions suited to your needs.",
      buttonColor: "text-[#41B723] border-[#41B723]",
      hover: "hover:bg-[#41B723]",
    },
    {
      bgImage: "/images/optimized/home/background3.png",
      icon: "/images/optimized/home/plan3.png",
      title: "Web Hosting",
      description:
        "Get robust and affordable web hosting services to run your business seamlessly.",
      buttonColor: "text-[#F6BA3A] border-[#F6BA3A] ",
      hover: "hover:bg-[#F6BA3A]",
    },
    {
      bgImage: "/images/optimized/home/background4.png",
      icon: "/images/optimized/home/plan4.png",
      title: "Cloud Hosting",
      description:
        "Power your business with reliable domain registration & cloud hosting.",
      buttonColor: "text-[#529CFC] border-[#529CFC]",
      hover: "hover:bg-[#529CFC]",
    },
    {
      bgImage: "/images/optimized/home/background5.png",
      icon: "/images/optimized/home/plan5.png",
      title: "VPS Hosting",
      description:
        "Achieve superior performance with our dedicated VPS hosting plans.",
      buttonColor: "text-[#D946EF] border-[#D946EF]",
      hover: "hover:bg-[#D946EF]",
    },
    {
      bgImage: "/images/optimized/home/background6.png",
      icon: "/images/optimized/home/plan6.png",
      title: "WordPress Hosting",
      description:
        "Optimize your WordPress website with fast and secure hosting services.",
      buttonColor: "text-[#475CD8] border-[#475CD8] ",
      hover: "hover:bg-[#475CD8]",
    },
  ];

  return (
    <div className="container py-12">
      <div
        className={
          "font-[700] text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h1>Some powerful features to help your website grow !</h1>
        <p
          className={
            "font-[400] text-base lg:text-xl text-center leading-[22px] text-[#393939] pt-5 " +
            dmsansfont
          }
        >
          Get all these features with our web hosting plans.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-[0px_4px_21px_2px_#00000014] overflow-hidden hover:scale-[1.03] transition-all duration-300 ease-in-out flex flex-col h-full"
          >
            <div className="relative h-[250px] w-full">
              <Image
                src={plan.bgImage}
                alt={plan.title}
                layout="fill"
                objectFit="cover"
                className="object-cover"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Image
                  width={100}
                  height={100}
                  src={plan.icon}
                  alt={plan.title}
                />
              </div>
            </div>

            <div className="p-6 text-center flex flex-col justify-end items-center flex-grow">
              <h3
                className={"font-[600] text-xl leading-[130%] " + poppinsfont}
              >
                {plan.title}
              </h3>
              <p
                className={
                  "font-[300] text-base leading-[130%] text-[#393939] pt-2 pb-4 max-w-sm " +
                  dmsansfont
                }
              >
                {plan.description}
              </p>
              <Link
                href="#plans"
                className={
                  `px-6 py-3 border-[1px] rounded-full font-[600] ${plan.buttonColor} ${plan.hover} hover:text-white transition-all ease-in-out duration-300 ` +
                  poppinsfont
                }
              >
                Check Plans
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewOurPlans;
