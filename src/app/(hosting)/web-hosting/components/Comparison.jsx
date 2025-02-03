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

function Comparison() {
  const [planData, setPlanData] = useState([
    {
      planName: "Web Essential",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/web-hosting/web-essential",
      feaures: [
        "-",
        "Unlimited",
        "Unlimited",
        "10",
        "Unmetered",
        "1",
        "2 GB",
        "5 Mb/s",
        "-",
        "-",
        "-",
        "1",
        "5",
        "-",
        "Weekly",
        "✓",
        "✓",
        "✓",
        "Unlimited",
        "25",
        "Unlimited",
        "Direct Admin",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "✓",
        "✓",
        "✓",
        "Upto 1,00,000",
        "✓",
        "✓",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Web Plus",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink: "https://myaccount.nestwebhost.com/store/web-hosting/web-plus",
      feaures: [
        "-",
        "Unlimited",
        "Unlimited",
        "25",
        "Unmetered",
        "1",
        "2 GB",
        "10 Mb/s",
        "-",
        "-",
        "-",
        "5",
        "10",
        "-",
        "Daily",
        "✓",
        "✓",
        "✓",
        "Unlimited",
        "50",
        "Unlimited",
        "cPanel",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "✓",
        "✓",
        "✓",
        "Upto 2,50,000",
        "✓",
        "✓",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Web Pro",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink: "https://myaccount.nestwebhost.com/store/web-hosting/web-pro",
      feaures: [
        `✓`,
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "Unmetered",
        "2",
        "4 GB",
        "20 Mb/s",
        `✓`,
        `✓`,
        `✓`,
        "25",
        "25",
        `✓`,
        "Daily",
        `✓`,
        "Premium DNS",
        `✓`,
        "Unlimited",
        "75",
        "Unlimited",
        "cPanel",
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        "Up to 5,00,000",
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
      ],
    },
    {
      planName: "Web Ultimate",
      price: {
        monthly: 0,
        annually: 0,
        triennially: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate",
      feaures: [
        `✓`,
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "Unmetered",
        "2",
        "4 GB",
        "30 Mb/s",
        `✓`,
        `✓`,
        `✓`,
        "50",
        "Unlimited",
        `✓`,
        "Daily",
        `✓`,
        "Premium DNS",
        `✓`,
        "Unlimited",
        "100",
        "Unlimited",
        "cPanel",
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        "Unlimited",
        `✓`,
        `✓`,
        `✓`,
        `✓`,
        `✓`,
      ],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("triennially");

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 3,
  });

  const features = [
    "Free Domain",
    "Websites",
    "NVMe SSD Storage",
    "Email Accounts",
    "Monthly bandwidth",
    "Shared CPUs",
    "Memory",
    "Input/output (I/O)",
    "Terminal Access",
    "Python Compatibility",
    "Nodejs Compatibility",
    "FTP users",
    "MySQL databases",
    "PostgreSQL",
    "Backups",
    "Direct database access",
    "DNS management",
    "Access with www.",
    "External domains",
    "Subdomains",
    "Alias domains",
    "Panel type",
    "Easy application installer",
    "phpMyAdmin",
    "CloudLinux",
    "CageFS",
    "Password protected directories",
    "SSH access",
    "FTP over SSL (FTPS)",
    "Raw access logs",
    "Site statistics",
    "Premium DNS",
    "SSL certificate",
    "24/7 hosting expert support",
    "Cron jobs",
    "File manager",
    "Number of files",
    "125+ free applications",
    "Web Mail",
    "Python",
    "Nodejs",
    "99.99% Uptime Guarantee",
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
        if (item.slug === "web-essential") {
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
        } else if (item.slug === "web-plus") {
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
        } else if (item.slug === "web-pro") {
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
        } else if (item.slug === "web-ultimate") {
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
    <div className="container my-14">
      <ComparisonHeader />
      {/* <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
        <div
          className={
            "flex bg-[#F4F4F4] rounded-[2px] sm:rounded-[110px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
            poppinsfont
          }
        >
          <div
            className={
              billingCycle === "monthly"
                ? "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("monthly")}
          >
            Monthly
          </div>
          <div
            className={
              billingCycle === "annually"
                ? "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("annually")}
          >
            Annually
          </div>
          <div
            className={
              billingCycle === "triennially"
                ? "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("triennially")}
          >
            Tri-annually
          </div>
          <div>
            <Image
              src="/images/other/bestdeal.png"
              width={100}
              height={20}
              className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px] sm:hidden"
              alt="70% off"
            />
            <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1] sm:hidden">
              70% off{" "}
            </div>
            <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0 sm:hidden">
              70% off
            </div>

            <Image
              src="/images/other/arrow.png"
              width={70}
              height={40}
              className="hidden sm:block absolute top-[10px] -right-[60px] sm:-right-[65px] h-[30px] sm:h-[40px] object-contain"
              alt="70% off"
            />
            <div
              className={
                `hidden sm:block  absolute top-0 -right-[140px] sm:-right-[175px] h-[40px] object-contain text-[#707070] sm:text-[18px] ` +
                schoolbellFont
              }
            >
              Flat 70% off on <br /> Tri-annually Plan
            </div>
          </div>
        </div>
      </div> */}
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
                    href={plan.planLink + `?billingcycle=${billingCycle}`}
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

export default Comparison;
