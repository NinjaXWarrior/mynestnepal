"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import "./Hero.css";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("annually");
  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "zoho-crm-standard": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-professional": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-enterprise": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-ultimate": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
  });

 
  const ref = useRef(null);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "zoho-crm-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-standard": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-professional") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-professional": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-enterprise") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-enterprise": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-ultimate": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.ceil(container.scrollWidth / container.clientWidth);
      setPageCount(pages);
    };

    const handleScroll = () => {
      if (!container) return;
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setActiveIndex(index);
    };

    updatePageCount();
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updatePageCount);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updatePageCount);
    };
  }, []);

  const scrollToSlide = (index) => {
    if (ref.current) {
      const width = ref.current.clientWidth;
      ref.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <section className="mt-16" id="plans">
        <div className="container">
          <div className="mx-auto flex flex-col gap-4 items-center">
            <h2
              className={
                "text-center font-[700] sm:leading-[44px] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="zoho-crm-text-gradient">Zoho CRM</span> plan !
            </h2>
            <h3
              className={
                "text-center text-[#424B57] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  Great for short-term value and growth
                </span>
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  A balanced choice for steady progress.
                </span>
              </div>
            </div>
          </div>
          <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div className="flex justify-center my-8 gap-4">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div
            onMouseOver={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "none";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "none";

              if (window?.safari) {
                history.pushState(null, null, location.href);
                window.onpopstate = function () {
                  history.go(1);
                };
              }
            }}
            onMouseOut={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "auto";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "auto";
            }}
          >
            <div
              className="w-full h-full flex mx-auto overflow-x-scroll"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              {" "}
              <EachPlans
                height={"min-h-[830px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="CRM Standard"
                productMoto="Streamline your business with Zoho CRM Standard."
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoho-crm-standard"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["zoho-crm-standard"].annually
                    : updatedPrices["zoho-crm-standard"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-standard?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (upto 34% Savings)"
                    : "with a 3-yr term (70% Savings)"
                }
              >
                {zohoCRMStandard?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
              <EachPlans
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[830px]"}
                productTitle="CRM Professional"
                productMoto="Maximize growth and profit with Zoho CRM Professional."
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoho-crm-professional"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["zoho-crm-professional"].annually
                    : updatedPrices["zoho-crm-professional"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-professional?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (upto 34% Savings)"
                    : "with a 3-yr term (70% Savings)"
                }
              >
                {zohoCRMProfessional?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
              <EachPlans
                border="border-[2px] border-[#e5e7eb]"
                height={"min-h-[830px]"}
                productTitle="CRM Enterprise"
                productMoto="Boost efficiency and growth with Zoho CRM Enterprise."
                featured={true}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoho-crm-enterprise"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["zoho-crm-enterprise"].annually
                    : updatedPrices["zoho-crm-enterprise"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-enterprise?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (upto 34% Savings)"
                    : "with a 3-yr term (70% Savings)"
                }
              >
                {zohoCRMEnterprise?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
              <EachPlans
                height={"min-h-[830px]"}
                border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
                productTitle="CRM Ultimate"
                productMoto="Achieve peak potential with Zoho CRM Ultimate."
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoho-crm-ultimate"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["zoho-crm-ultimate"].annually
                    : updatedPrices["zoho-crm-ultimate"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-ultimate?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (upto 34% Savings)"
                    : "with a 3-yr term (70% Savings)"
                }
              >
                {zohoCRMUltimate?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

const zohoCRMStandard = [
  {
    feature: "<b>Mass</b> Email",
    bg: "",
  },
  {
    feature: "<b>Custom</b> Modules",
    bg: "",
  },
  {
    feature: "<b>Workflows</b> Automation",
    bg: "",
  },
  {
    feature: "<b>Cadences</b> for Sales Engagement",
    bg: "",
  },
  {
    feature: "<b>Sales</b> Forecasting",
    bg: "",
  },
  {
    feature: "<b>Lookup</b> Fields",
    bg: "",
  },
  {
    feature: "<b>Canvas</b> - CRM Customization",
    bg: "",
  },
  {
    feature: "<b>Office 365</b> Integration",
    bg: "",
  },
  {
    feature: "<b>Zoho Marketplace</b> Extensions",
    bg: "",
  },
];

const zohoCRMProfessional = [
  {
    feature: "<b>Blueprint</b> - Process Automation",
    bg: "",
  },
  {
    feature: "<b>CPQ</b> - Configure, Price, Quote",
    bg: "",
  },
  {
    feature: "<b>SalesSignals</b> - Real-time Alerts",
    bg: "",
  },
  {
    feature: "<b>Inventory</b> Management",
    bg: "",
  },
  {
    feature: "<b>Webhooks</b> for Automation",
    bg: "",
  },
  {
    feature: "<b>Assignment</b> Rules",
    bg: "",
  },
  {
    feature: "<b>Validation</b> Rules",
    bg: "",
  },
  {
    feature: "<b>Kiosk Studio</b> for Custom Apps",
    bg: "",
  },
  {
    feature: "<b>Google Ads</b> Integration",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Standard</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const zohoCRMEnterprise = [
  {
    feature: "<b>Zia</b> - AI Assistant",
    bg: "",
  },
  {
    feature: "<b>Territory</b> Management",
    bg: "",
  },
  {
    feature: "<b>Custom</b> Functions",
    bg: "",
  },
  {
    feature: "<b>Journey</b> Orchestration",
    bg: "",
  },
  {
    feature: "<b>Multi-user</b> Portals",
    bg: "",
  },
  {
    feature: "<b>Page</b> Layouts",
    bg: "",
  },
  {
    feature: "<b>Client</b> Scripts",
    bg: "",
  },
  {
    feature: "<b>Approval</b> Process",
    bg: "",
  },
  {
    feature: "<b>Sandbox</b> - Testing Environment",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Professional</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const zohoCRMUltimate = [
  {
    feature: "<b>Enhanced</b> Feature Limits",
    bg: "",
  },
  {
    feature: "<b>Extended</b> AI Capabilities",
    bg: "",
  },
  {
    feature: "<b>Advanced</b> Customization",
    bg: "",
  },
  {
    feature: "<b>Data</b> Preparation",
    bg: "",
  },
  {
    feature: "<b>Augmented</b> Analytics",
    bg: "",
  },
  {
    feature: "<b>Data</b> Storytelling",
    bg: "",
  },
  {
    feature: "<b>Unified</b> Business Insights",
    bg: "",
  },
  {
    feature: "<b>Advanced</b> Administration",
    bg: "",
  },
  {
    feature: "<b>Enhanced</b> Security",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Enterprise</b>",
    bg: "bg-[#BBFFAA]",
  },
];
