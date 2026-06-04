"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { Check, Tablet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import "./Plan.css";

const Plan = () => {
  const [plan, setPlan] = useState({
    title: "Microsoft Copilot",
    price: 0,
    features: [
      "Perfect for teams looking to streamline development",
      "Focuses on core coding tasks with intelligent with AI-driven assistance",
      "Automates repetitive coding and error-checking to boost efficiency",
      "Manage projects effectively with smart suggestions",
    ],
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "microsoft-copilot") {
          setPlan({
            ...plan,
            price: item.pricing.NPR.annually,
          });
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div className="container bg-[#37482D] rounded-xl w-full relative py-10" id="plans">
      <div className="">
        <div className=" pb-20">
          <h2
            className={
              "font-semibold text-[22px] sm:text-4xl lg:text-[42px] sm:leading-[44px] md:leading-[52px] text-white! text-center pb-2 px-2 "             }
          >
            Choose the Microsoft Copilot Plan for Your Business 
          </h2>
          <p
            className={
              "text-sm sm:text-base md:text-lg text-[#e4e4e4] text-center px-2 "             }
          >
            Empower modern teams with secure AI-powered collaboration through Microsoft Copilot.
          </p>
        </div>
      </div>
      <div className="md:px-8 xl:px-30 relative bg-transparent">
        <div className="relative w-full rounded-xl gradient-border shadow-md mx-auto bg-transparent">
          <div
            className={
              "absolute -top-6 md:-top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#F39E98] via-[#AC8EE8] to-[#7A93C5] text-white px-4 md:px-8  py-2 md:py-3 lg:py-3 rounded-full shadow-md font-semibold text-base lg:text-lg text-center min-w-[200px] "             }
          >
            <span className="hidden lg:block">
              Best Starter Plan – Try Now!
            </span>
            <span className="block lg:hidden ">Best Starter Plan</span>
          </div>
          <div className="p-8 pt-16 grid grid-cols-1 lg:grid-cols-2 lg:divide-x-[1.36px] divide-[#EAECF7]">
            <div className="flex flex-col justify-between gap-4 ">
              <div className="flex gap-4 items-center">
                <Image
                  src="/images/optimized/copilot/copilotplan.png"
                  height={80}
                  width={80}
                  alt="copilotplan"
                />
                <div>
                  <h3
                    className={
                      "font-medium text-2xl sm:text-[24px] sm:leading-[42px] text-[#18181F] " 
                    }
                  >
                    {plan.title}
                  </h3>
                  <div
                    className={
                      "flex flex-col sm:flex-row sm:gap-8 text-[22px] text-black "                     }
                  >
                    <div className="flex gap-2 items-center">
                      <Tablet />{" "}
                      <span className="text-sm sm:text-base">Mobile</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-earth-icon lucide-earth"
                      >
                        <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
                        <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
                        <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      <span className="text-sm sm:text-base">Web app</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"font-semibold text-[#18181F] " }>
                <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">
                  रु.
                </span>{" "}
                <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">
                  {plan.price}
                </span>
                <span className="text-lg leading-8 text-[#18181F]/60">
                  /year
                </span>
                <div
                  className={
                    "text-sm sm:text-base leading-6 text-[#494949]/80 " +
                    dmsansfont
                  }
                >
                  Exclusive of taxes.
                </div>
              </div>
            </div>
            <div className="flex flex-col md:px-6">
              <ul className="flex flex-col gap-4 py-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="size-5 shrink-0 bg-[#37482D] rounded-full  flex justify-center items-center mt-1">
                      <Check strokeWidth={2.5} color="#fff" size={12} />
                    </div>
                    <span
                      className={
                        "text-sm sm:text-base md:text-lg  sm:leading-7 text-[#494949] max-w-[444px] "                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col md:flex-row gap-4 mt-6 justify-between">
                <Link
                  href="https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-copilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "bg-[#37482D] text-white lg:text-nowrap font-medium text-[14.5px] py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md text-center " +
                    dmsansfont
                  }
                  aria-label="Buy Microsoft Copilot — opens in a new tab"
                >
                  Buy Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
