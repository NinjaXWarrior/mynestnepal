"use client";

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

import Button from "@/components/reusables/Button";
import ComparisonHeader from "./ComparisonHeader";
import { useBillingCycle } from "@/context/BillingCycleContext";

function Comparision() {
  const [planData, setPlanData] = useState([
    {
      planName: "CRM Standard",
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
        "2 GB",
        "-",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "CRM Professional",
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
        "Daily",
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
        "2 GB",
        "-",
        "-",
        "✓",
        "-",
      ],
    },
    {
      planName: "CRM Enterprise",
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
        "Daily",
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Multiple",
        "✓",
        "2 GB",
        "✓",
        "✓",
        "✓",
        "-",
      ],
    },
    {
      planName: "CRM Ultimate",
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
        "Daily",
        "Unlimited",
        "Unlimited",
        "Unlimited",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Multiple",
        "✓",
        "4 GB",
        "✓",
        "✓",
        "✓",
        "✓",
      ],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("annually");
  // const { billingCycle, setBillingCycle } = useBillingCycle();

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 3,
  });

  const features = [
    "Websites",
    "nvme-SSD Storage",
    "Bandwidth",
    "Backups",
    "MySQL Databases",
    "Free SSL Certificate",
    "Email Accounts",
    "cPanel + 1-Click Install",
    "Managed WordPress",
    "Multiple PHP Versions",
    "PHP, Node.js & Python Support",
    "Free Website Migration",
    "24/7 Support",
    "Data Centers",
    "99.9% Uptime",
    "LVE RAM",
    "Free .COM/.NET/.ORG Domain",
    "Anycast Nameservers",
    "SSH Access",
    "Google Workspace Account",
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
        if (item.slug === "zoho-crm-standard") {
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
        } else if (item.slug === "zoho-crm-professional") {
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
        } else if (item.slug === "zoho-crm-enterprise") {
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
        } else if (item.slug === "zoho-crm-ultimate") {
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
    <section className="bg-[#FFF8F3]">
      <div className="container pb-10">
        <ComparisonHeader />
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
                    color={
                      indexState.initialIndex === 0 ? "#888888" : "#242424"
                    }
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
                        {Math.ceil(
                          plan.price[billingCycle] /
                            (billingCycle === "monthly"
                              ? 1
                              : billingCycle === "annually"
                                ? 12
                                : 36),
                        )}
                        <span className={"text-lg font-[300] " + poppinsfont}>
                          /mo
                        </span>
                      </p>
                    </div>
                    <div className="mt-4 bg-[#BBFFAA] px-2 py-1">
                      <span
                        className={`text-[#00A871] font-medium text-[14px] ${poppinsfont}`}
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

                    <Button href={plan.planLink} variant="comparisionpricing" className="text-[#311F10]! hover:bg-[#311F10]! hover:text-white! border-[#311F10]!">
                      Select Plan
                    </Button>
                  </div>
                </div>
              ))}
          </div>
          <div className="w-full border-b-2 pt-6 text-gray-300/80"></div>
          <div className="w-full bg-[#FAFAFA] py-3 px-4 mt-6">
            <span className={`text-[#707070] text-[18px] ${poppinsfont}`}>
              Features
            </span>
          </div>
          <div
            className={`w-full gap-5 divide-y divide-[#e5e7eb] text-[#242424] text-[16px] max-h-[480px] rounded-sm overflow-y-scroll ${poppinsfont}`}
          >
            {features.map((feature, feature_index) => (
              <div
                key={feature_index}
                className="grid grid-cols-2 lg:grid-cols-4 px-4 py-3.5 bg-white"
              >
                <div>{features[feature_index]}</div>
                {planData
                  .slice(indexState.initialIndex, indexState.finalIndex)
                  .map((plan, plan_index) => (
                    <div
                      key={plan_index}
                      className="w-full text-center font-medium"
                    >
                      {plan.feaures[feature_index]}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Comparision;
