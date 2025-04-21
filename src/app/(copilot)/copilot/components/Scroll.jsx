"use client";

import { Check, Earth, Laptop, Tablet } from "lucide-react";
import Image from "next/image";
import React from "react";
import "./Scroll.css";

const Scroll = () => {
  const plans = [
    {
      title: "Microsoft Copilot",
      price: "22.99",
      features: [
        "Designed for businesses with up to 25 employees.",
        "Focuses on essential HR functions to support business growth.",
        "Streamlines HR operations, allowing businesses to focus on expansion.",
        "Plan for the future with projected cash flows.",
      ],
    },
    {
      title: "Microsoft Copilot",
      price: "22.99",
      features: [
        "Designed for businesses with up to 25 employees.",
        "Focuses on essential HR functions to support business growth.",
        "Streamlines HR operations, allowing businesses to focus on expansion.",
        "Plan for the future with projected cash flows.",
      ],
    },
    {
      title: "Microsoft Copilot",
      price: "22.99",
      features: [
        "Designed for businesses with up to 25 employees.",
        "Focuses on essential HR functions to support business growth.",
        "Streamlines HR operations, allowing businesses to focus on expansion.",
        "Plan for the future with projected cash flows.",
      ],
    },
    {
      title: "Microsoft Copilot",
      price: "22.99",
      features: [
        "Designed for businesses with up to 25 employees.",
        "Focuses on essential HR functions to support business growth.",
        "Streamlines HR operations, allowing businesses to focus on expansion.",
        "Plan for the future with projected cash flows.",
      ],
    },
  ];

  return (
    <div className="container">
      <h2 className="font-poppins font-semibold text-[42px] leading-[52px] text-[#12141D] text-center py-14">
        The all-in-one solution for employee benefits
      </h2>
      <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-hide pt-10">
        {plans.map((plan, index) => {
          const [mainPrice, subPrice] = plan.price.split(".");

          return (
            <div
              key={index}
              className="relative w-full bg-white rounded-xl gradient-border shadow-md flex-shrink-0"
            >
              {index === 0 && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#F39E98] via-[#AC8EE8] to-[#7A93C5] text-white px-8 md:px-24 py-1 md:py-3 rounded-full shadow-md font-poppins font-semibold text-[16px] lg:text-[22px] text-center min-w-[200px]">
                  Best Starter Plan – Try Now!
                </div>
              )}

              <div className="p-6 pt-16 grid grid-cols-1 lg:grid-cols-2 lg:divide-x-[1.36px] divide-[#EAECF7]">
                <div className="flex flex-col justify-between gap-4 mb-4 pr-6">
                  <div className="flex gap-4 items-center">
                    <Image
                      src="/cop.png"
                      height={80}
                      width={80}
                      alt={`${plan.title} plan icon`}
                    />
                    <div>
                      <h3 className="font-poppins font-medium text-[34px] leading-[42px] text-[#18181F]">
                        {plan.title}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:gap-8 font-dmsans text-[22px] text-black">
                        <div className="flex gap-1 items-center">
                          <Tablet /> Mobile
                        </div>
                        <div className="flex gap-1 items-center">
                          {/* <Earth /> */}
                           Web app
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="font-poppins font-semibold text-[#18181F]">
                    {plan.price === "Custom" ? (
                      <span className="text-[72px] leading-none">Custom</span>
                    ) : (
                      <>
                        <span className="text-[72px] leading-none">रु.</span>{" "}
                        <span className="text-[72px] leading-none">
                          {mainPrice}
                        </span>
                        <sup className="text-3xl leading-10">.{subPrice}</sup>
                        <span className="text-lg leading-8 text-[#18181F]/60">
                          /month
                        </span>
                      </>
                    )}
                    <div className="font-dmsans text-base leading-6 text-[#494949]/80">
                      {plan.price === "Custom"
                        ? "Contact us"
                        : "Billed annually."}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:pl-6">
                  <ul className="flex flex-col gap-4 py-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-4">
                        <div className="min-h-8 min-w-8 bg-[#D5D7FF] rounded-full flex justify-center items-center mt-1">
                          <Check strokeWidth={2.5} color="#464FEB" size={16} />
                        </div>
                        <span className="font-dmsans text-base sm:text-xl leading-7 text-[#494949] max-w-[444px]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col md:flex-row gap-4 mt-6 justify-between">
                    <button className="bg-[#464FEB] font-poppins font-semibold text-xl text-white rounded-full px-12 py-2.5 hover:opacity-90 transition-opacity">
                      Get Started
                    </button>
                    <button className="font-poppins font-semibold text-xl underline text-[#464FEB]">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Scroll;
