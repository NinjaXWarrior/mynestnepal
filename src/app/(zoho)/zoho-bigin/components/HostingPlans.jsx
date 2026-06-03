"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import EachPlans from "@/components/reusables/universal/EachPlans";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("annually");
  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [updatedPrices, setUpdatedPrices] = React.useState({
    "bigin-crm-express": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "bigin-crm-premier": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "bigin-crm-360": {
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
        if (item.slug === "bigin-crm-express") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-crm-express": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "bigin-crm-premier") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-crm-premier": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "bigin-360") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-crm-360": {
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
        <div className="container lg:px-0!">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className={
                "text-center font-bold sm:font-bold leading-[44px] text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 "
              }
              id="plans"
            >
              Choose Your <span className="">Bigin</span> Plan
            </h2>
            <h3
              className={
                "text-center text-[#393939] font-normal text-sm sm:text-lg max-w-[700px] sm:mt-2 "
              }
            >
              Boost productivity with Bigin by Zoho - the ultimate CRM for small
              businesses. Contact us today for seamless integration & expert
              guidance.
            </h3>
          </div>
          <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div className="flex justify-center my-8 gap-4">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2 rounded-full transition-all ${activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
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
            className=" mx-auto "
          >
            <div
              className="w-full h-full flex mx-auto overflow-x-scroll"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              <EachPlans
                    primaryColor="bg-[#103C46]!"
              chevronColor="border-[#103C46]"
        
                height={"min-h-[850px] border border-[#CDCDCD] h-full"}
                productTitle="Bigin Express"
                productMoto="Affordable CRM solution for small teams and growing businesses."
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["bigin-crm-express"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-express"].annually
                      : updatedPrices["bigin-crm-express"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-crm-express?billingcycle=${billingCycle === "monthly"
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
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                }
              >
                {biginExpress?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

                        <div
                          className={cn(item.bg, "text-sm")}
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
                    primaryColor="bg-[#103C46]!"
              chevronColor="border-[#103C46]"
                height={"min-h-[850px] border border-[#CDCDCD] h-full"}
                productTitle="Bigin Premier"
                productMoto="Advanced CRM solution for scaling businesses with automation and customization."
                featured={true}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["bigin-crm-premier"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-premier"].annually
                      : updatedPrices["bigin-crm-premier"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-crm-premier?billingcycle=${billingCycle === "monthly"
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
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                }
              >
                {biginPremier?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

                        <div
                          className={cn(item.bg, "text-sm")}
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
                    primaryColor="bg-[#103C46]!"
              chevronColor="border-[#103C46]"
                height={"min-h-[850px] border border-[#CDCDCD] h-full"}
                productTitle="Bigin 360"
                productMoto="Enterprise-grade CRM with premium features for large teams and high-volume operations."
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["bigin-crm-360"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-360"].annually
                      : updatedPrices["bigin-crm-360"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-360?billingcycle=${billingCycle === "monthly"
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
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                }
              >
                {bigin360?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

                        <div
                          className={cn(item.bg, "text-sm")}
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

const biginExpress = [
  {
    feature: "<b>3</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>50,000</b> Records",
    bg: "",
  },
  {
    feature: "<b>Email & WhatsApp Business</b> Integration",
    bg: "",
  },
  {
    feature: "<b>30</b> Automations",
    bg: "",
  },
  {
    feature: "<b>Mass Emails</b> with Email Insights",
    bg: "",
  },
  {
    feature: "<b>No-code Forms</b> for Contacts & Pipelines",
    bg: "",
  },
  {
    feature: "<b>Customizable Dashboards</b> with Charts and KPIs",
    bg: "",
  },
  {
    feature: "<b>10 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>Zoho Books, Invoice,</b> and <b>Zoho Meeting</b> Integration",
    bg: "",
  },
  {
    feature:
      "<b>Google Workspace, Microsoft 365, Teams, Zoom Meeting, Mailchimp</b> and <b>X</b> Integration",
    bg: "",
  },
  {
    feature:
      "<b>Facebook, Instagram, LinkedIn, TikTok</b> Leads Ads Integration",
    bg: "",
  },
];

const biginPremier = [
  {
    feature: "<b>5</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>100,000</b> Records",
    bg: "",
  },
  {
    feature: "<b>Advanced Field Types</b>",
    bg: "",
  },
  {
    feature: "<b>50</b> Advanced Automations",
    bg: "",
  },
  {
    feature: "<b>Payment Links</b>",
    bg: "",
  },
  {
    feature: "<b>Stage Transition Rules</b>",
    bg: "",
  },
  {
    feature: "<b>Global Selling</b> with Multiple Currencies",
    bg: "",
  },
  {
    feature: "<b>Customizable Dashboards</b> - Target Meter",
    bg: "",
  },
  {
    feature: "<b>25 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>Cleanup Duplicates</b>",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Express</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const bigin360 = [
  {
    feature: "<b>15</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>1 Million</b> Records",
    bg: "",
  },
  {
    feature: "<b>Email-In</b> pre-installed with <b>5 aliases</b>",
    bg: "",
  },
  {
    feature: "<b>100</b> Advanced Automation Rules",
    bg: "",
  },
  {
    feature: "<b>File Cabinet</b> pre-installed with <b>5 GB</b> storage",
    bg: "",
  },
  {
    feature: "<b>50 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>1000 Mass Mails</b> per Day",
    bg: "",
  },
  {
    feature: "<b>Highest Limits</b> for Features",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Premier</b>",
    bg: "bg-[#BBFFAA]",
  },
];
