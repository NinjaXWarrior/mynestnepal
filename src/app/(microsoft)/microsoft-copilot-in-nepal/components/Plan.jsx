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
    <div className="container py-12 xl:h-[90vh] 2xl:h-[100vh]" id="plans">
      <div className="bg-[#E3E4FF] rounded-xl xl:h-[60vh] w-full">
        <div className="pt-12 pb-20">
          <h2
            className={
              "font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[52px] text-[#12141D] text-center pb-4 " +
              poppinsfont
            }
          >
            Choose Your Copilot Plan
          </h2>
          <p
            className={"text-lg text-[#393939] text-center px-2 " + poppinsfont}
          >
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence
          </p>
        </div>
        <div className="md:px-8">
          <div className="relative w-full bg-white rounded-xl gradient-border shadow-md mx-auto">
            <div
              className={
                "absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#F39E98] via-[#AC8EE8] to-[#7A93C5] text-white px-4 md:px-8 lg:px-24 py-2 md:py-3 lg:py-4 rounded-full shadow-md font-semibold text-base lg:text-[22px] text-center min-w-[200px] " +
                poppinsfont
              }
            >
              Best Starter Plan – Try Now!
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
                        "font-medium text-[34px] leading-[42px] text-[#18181F] " +
                        poppinsfont
                      }
                    >
                      {plan.title}
                    </h3>
                    <div
                      className={
                        "flex flex-col sm:flex-row sm:gap-8 text-[22px] text-black " +
                        dmsansfont
                      }
                    >
                      <div className="flex gap-2 items-center">
                        <Tablet /> <span>Mobile</span>
                      </div>
                      <div className="flex gap-2 items-center">
                        {/* <Earth /> */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          class="lucide lucide-earth-icon lucide-earth"
                        >
                          <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
                          <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
                          <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                        <span>Web app</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"font-semibold text-[#18181F] " + poppinsfont}>
                  <span className="text-4xl md:text-6xl lg:text-[72px] leading-none">
                    रु.
                  </span>{" "}
                  <span className="text-4xl md:text-6xl lg:text-[72px] leading-none">
                    {plan.price}
                  </span>
                  {/* <sup className="text-3xl leading-10">.{plan.price}</sup> */}
                  <span className="text-lg leading-8 text-[#18181F]/60">
                    /year
                  </span>
                  <div
                    className={
                      "text-base leading-6 text-[#494949]/80 " + dmsansfont
                    }
                  >
                    Exclusive of taxes.
                  </div>
                </div>
              </div>
              <div className="flex flex-col md:px-6">
                <ul className="flex flex-col gap-4 py-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="min-h-7 min-w-7 bg-[#D5D7FF] rounded-full flex justify-center items-center mt-1">
                        <Check strokeWidth={2.5} color="#464FEB" size={16} />
                      </div>
                      <span
                        className={
                          "text-base md:text-lg lg:text-xl leading-7 text-[#494949] max-w-[444px] " +
                          dmsansfont
                        }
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
                    className={
                      "bg-[#464FEB] text-white lg:text-nowrap font-medium text-[14.5px] py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-full text-center " +
                      dmsansfont
                    }
                  >
                    Buy Now
                  </Link>
                  {/* <button
                    className={
                      "hover:scale-[1.03] transition-all ease-in-out duration-300 font-semibold text-[14.5px] underline text-[#464FEB] " +
                      dmsansfont
                    }
                  >
                    Buy Now
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
