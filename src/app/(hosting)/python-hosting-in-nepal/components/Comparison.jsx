"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useEffect, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import whmcsData from "../../../../../data/whmcs.json";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import {
  dateAfter1Month,
  dateAfter1Year,
  dateAfter2Years,
  dateAfter3Years,
  dateAfter6Months,
  months,
} from "@/utils/date.util";

import ComparisonHeader from "./ComparisonHeader";
import { schoolbellFont } from "@/components/font/schoolbell";

function Comparision() {
  const [planData, setPlanData] = useState([
    {
      planName: "Python Basic",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka",
      feaures: [
        "1",
        "5 GB",
        "Unlimited",
        "Weekly",
        "10",
        "✓",
        "10",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Single",
        "✓",
        "2GB",
        "-",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Python Standard",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro",
      feaures: [
        "5",
        "Unlimited",
        "Unlimited",
        "Daliy",
        "30",
        "✓",
        "50",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Single",
        "✓",
        "2GB",
        "✓",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Python Advanced",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
      feaures: [
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "Daliy",
        "Unlimited",
        "✓",
        "Unlimited",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Multiple",
        "✓",
        "2GB",
        "✓",
        "✓",
        "✓",
        "-",
      ],
    },
    {
      planName: "Python Ultimate",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
      feaures: [
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "Daliy",
        "Unlimited",
        "✓",
        "Unlimited",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Multiple",
        "✓",
        "2GB",
        "✓",
        "✓",
        "✓",
        "✓",
      ],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("triennially");

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 3,
  });

  const features = [
    "Websites",
    "nvme SSD Storage",
    "Bandwidth",
    "Backups",
    "MySQL Databases",
    "FreenSSL",
    "E-Mail Accounts",
    "cPanel + 1-Click Installer",
    "Managed WordPress",
    "Multiple PHP Versions",
    "PHP, Python & Node.js Support",
    "Free Website Migration",
    "24/7 Support",
    "Data Centers",
    "99.9% Uptime Guarantee",
    "LVE RAM",
    "SSH Access",
    "Free .COM/.NET/.ORG Domain",
    "Anycast Nameservers",
    "Free Google Workspace Account",
  ];

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIndexState({
        initialIndex: 0,
        finalIndex: 1,
      });
    }
  }, []);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "cloud-thikka") {
          setPlanData((prev) => [
            {
              ...prev[0],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                triennially: item.pricing.NPR.triennially,
              },
            },
            prev[1],
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "cloud-ramro") {
          setPlanData((prev) => [
            prev[0],
            {
              ...prev[1],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                triennially: item.pricing.NPR.triennially,
              },
            },
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "cloud-babaal") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            {
              ...prev[2],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                triennially: item.pricing.NPR.triennially,
              },
            },
            prev[3],
          ]);
        } else if (item.slug === "cloud-babaal") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            prev[2],
            {
              ...prev[3],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                triennially: item.pricing.NPR.triennially,
              },
            },
          ]);
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div className="container pb-10">
      <ComparisonHeader />
      <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
        <div
          className={
            "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
            poppinsfont
          }
        >
          <div
            className={
              billingCycle === "annually"
                ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
            }
            onClick={() => setBillingCycle("annually")}
          >
            Annually
            <span className="text-[14.5px] font-[300] hidden md:flex text-center">
              A balanced choice for steady progress.
            </span>
          </div>
          <div
            className={
              billingCycle === "triennially"
                ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
            }
            onClick={() => setBillingCycle("triennially")}
          >
            Tri-Annually
            <span className="text-[14.5px] font-[300] hidden md:flex text-center">
              Great for long-term value and growth
            </span>
          </div>
          <div>
            <div className="w-[100px] bg-blue-500 absolute md:-top-[26px] md:right-[24px] -top-[27px] right-[32px] h-[26px] md:hidden rounded-t-md" />
            <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[58px] font-[500] z-[1] md:hidden">
              70% off
            </div>

            <Image
              src="/images/other/arrow.png"
              width={70}
              height={40}
              className="hidden lg:block absolute top-[10px] -right-[60px] lg:-right-[65px] h-[30px] lg:h-[40px] object-contain"
              alt="70% off"
            />
            <div
              className={
                `hidden lg:block absolute top-0 -right-[140px] lg:-right-[175px] h-[40px] object-contain text-[#707070] lg:text-[18px] ` +
                schoolbellFont
              }
            >
              Flat 70% off on <br /> Tri-annually Plan
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16 flex flex-col">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="flex flex-col">
            <span className={`text-[#707070] text-[18px] ${poppinsfont}`}>
              Plan
            </span>
            <div className="flex items-center justify-start gap-4 mt-3">
              <button
                onClick={() => {
                  setIndexState({
                    initialIndex: indexState.initialIndex - 1,
                    finalIndex: indexState.finalIndex - 1,
                  });
                }}
                disabled={indexState.initialIndex === 0}
                className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
              >
                <ArrowLeft
                  size={24}
                  strokeWidth={indexState.initialIndex === 0 ? 2 : 2.5}
                  color={indexState.initialIndex === 0 ? "#888888" : "#242424"}
                />
              </button>
              <button
                onClick={() => {
                  setIndexState({
                    initialIndex: indexState.initialIndex + 1,
                    finalIndex: indexState.finalIndex + 1,
                  });
                }}
                disabled={indexState.finalIndex === planData.length}
                className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
              >
                <ArrowRight
                  size={24}
                  strokeWidth={
                    indexState.finalIndex === planData.length ? 2 : 2.5
                  }
                  color={
                    indexState.finalIndex === planData.length
                      ? "#888888"
                      : "#242424"
                  }
                />
              </button>
            </div>
          </div>
          {planData
            .slice(indexState.initialIndex, indexState.finalIndex)
            .map((plan, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-start"
              >
                <div className="flex flex-col items-start justify-center">
                  <span
                    className={`text-[#707070] text-[18px] font-[400] ${poppinsfont}`}
                  >
                    {plan.planName}
                  </span>
                  <div className="mt-2">
                    <p className="text-5xl font-bold gap-3 text-[#242424]">
                      <span className="text-lg">रू.</span>
                      {plan.price[billingCycle] /
                        (billingCycle === "monthly"
                          ? 1
                          : billingCycle === "annually"
                          ? 12
                          : 36)}
                      <span className={"text-lg font-[300] " + poppinsfont}>
                        /mo
                      </span>
                    </p>
                  </div>
                  <div className="mt-4 bg-[#BBFFAA] px-2 py-1">
                    <span
                      className={`text-[#00A871] font-[500] text-[14px] ${poppinsfont}`}
                    >
                      save{" "}
                      {billingCycle === "monthly"
                        ? "nothing"
                        : billingCycle === "annually"
                        ? "50%"
                        : "70%"}{" "}
                      with{" "}
                      {billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "1 Year"
                        : "3 Year"}{" "}
                      Term
                    </span>
                  </div>
                  <p
                    className={`text-[14px] font-[400] text-[#707070] mt-4 ${montserratfont}`}
                  >
                    {`You pay Rs. ${
                      plan.price[billingCycle]
                    } today. Renews at same price on ${
                      billingCycle === "monthly"
                        ? dateAfter1Month.getDate()
                        : billingCycle === "semiannually"
                        ? dateAfter6Months.getDate()
                        : billingCycle === "annually"
                        ? dateAfter1Year.getDate()
                        : billingCycle === "biennially"
                        ? dateAfter2Years.getDate()
                        : dateAfter3Years.getDate()
                    } ${
                      billingCycle === "monthly"
                        ? months[dateAfter1Month.getMonth()]
                        : billingCycle === "semiannually"
                        ? months[dateAfter6Months.getMonth()]
                        : billingCycle === "annually"
                        ? months[dateAfter1Year.getMonth()]
                        : billingCycle === "biennially"
                        ? months[dateAfter2Years.getMonth()]
                        : months[dateAfter3Years.getMonth()]
                    }, ${
                      billingCycle === "monthly"
                        ? dateAfter1Month.getFullYear()
                        : billingCycle === "semiannually"
                        ? dateAfter6Months.getFullYear()
                        : billingCycle === "annually"
                        ? dateAfter1Year.getFullYear()
                        : billingCycle === "biennially"
                        ? dateAfter2Years.getFullYear()
                        : dateAfter3Years.getFullYear()
                    }.`}
                  </p>
                  <Link
                    href={plan.planLink}
                    className={`mt-5 text-center flex items-center justify-center w-full bg-[#242424] text-white rounded font-[500] py-2.5 ${poppinsfont} hover:scale-105 transition-all ease-in-out duration-300`}
                  >
                    Select Plan
                  </Link>
                </div>
              </div>
            ))}
        </div>
        <div className="w-full bg-[#FAFAFA] py-3 px-4 mt-6">
          <span className={`text-[#707070] text-[18px] ${poppinsfont}`}>
            Features
          </span>
        </div>
        <div
          className={`w-full gap-5 divide-y text-[#242424] text-[16px] max-h-[480px] overflow-y-scroll ${poppinsfont}`}
        >
          {features.map((feature, feature_index) => (
            <div className="grid grid-cols-2 lg:grid-cols-4 px-4 py-3.5 ">
              <div>{features[feature_index]}</div>
              {planData
                .slice(indexState.initialIndex, indexState.finalIndex)
                .map((plan, plan_index) => (
                  <div className="w-full text-center font-medium">
                    {plan.feaures[feature_index]}
                  </div>
                ))}
            </div>
          ))}
        </div>
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 px-4 py-3 lg:gap-10">
            <div></div>
            {planData
              .slice(indexState.initialIndex, indexState.finalIndex)
              .map((plan, index) => (
                <Link
                  href={plan.planLink + `?billingcycle=${billingCycle}`}
                  className={`mt-5 text-center flex items-center justify-center w-full bg-[#242424] text-white rounded font-[500] py-2.5 ${poppinsfont}`}
                >
                  Select Plan
                </Link>
              ))}
          </div> */}
      </div>
    </div>
  );
}

export default Comparision;
