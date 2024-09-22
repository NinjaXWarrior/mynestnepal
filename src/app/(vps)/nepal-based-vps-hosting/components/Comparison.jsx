"use client";

import Link from "next/link";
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

function Comparison() {
  const [planData, setPlanData] = useState([
    {
      planName: "NP Essential",
      price: {
        monthly: 0,
        annually: 0,
        semiannually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-essential",
      feaures: ["1", "2 GB", "20 GB", "1", "✓", "✓"],
    },
    {
      planName: "NP Plus",
      price: {
        monthly: 0,
        annually: 0,
        semiannually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-plus",
      feaures: ["2", "4 GB", "40 GB", "1", "✓", "✓"],
    },
    {
      planName: "NP Pro",
      price: {
        monthly: 0,
        annually: 0,
        semiannually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-pro",
      feaures: ["4", "8 GB", "160 GB", "1", "✓", "✓"],
    },
    {
      planName: "NP Ultimate",
      price: {
        monthly: 0,
        annually: 0,
        semiannually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-ultimate",
      feaures: ["8", "16 GB", "240 GB", "1", "✓", "✓"],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("annually");

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 3,
  });

  const features = [
    "vCore(s)",
    "RAM",
    "nvme-SSD Disk Space",
    "IPv4 Address",
    "Unmetered Bandwidth",
    "Root Access",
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
        if (item.slug === "np-essential") {
          setPlanData((prev) => [
            {
              ...prev[0],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                semiannually: item.pricing.NPR.semiannually,
              },
            },
            prev[1],
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "np-plus") {
          setPlanData((prev) => [
            prev[0],
            {
              ...prev[1],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                semiannually: item.pricing.NPR.semiannually,
              },
            },
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "np-pro") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            {
              ...prev[2],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                semiannually: item.pricing.NPR.semiannually,
              },
            },
            prev[3],
          ]);
        } else if (item.slug === "np-ultimate") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            prev[2],
            {
              ...prev[3],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
                semiannually: item.pricing.NPR.semiannually,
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
              billingCycle === "semiannually"
                ? "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("semiannually")}
          >
            Semi-Annually
          </div>
          <div
            className={
              billingCycle === "annually"
                ? "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("annually")}
          >
            Annually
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
                          : billingCycle === "semiannually"
                          ? 6
                          : 36)}
                      <span className={"text-lg font-[300] " + poppinsfont}>
                        /mo
                      </span>
                    </p>
                  </div>
                  {/* <div className="mt-4 bg-[#BBFFAA] px-2 py-1">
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
                  </div> */}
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

export default Comparison;
