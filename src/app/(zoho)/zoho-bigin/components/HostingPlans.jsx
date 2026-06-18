"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import whmcsData from "../../../../../data/whmcs.json";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

// ---------- Feature lists (unchanged from your Bigin code) ----------
const biginExpress = [
  { feature: "<b>3</b> Team Pipelines", bg: "" },
  { feature: "<b>50,000</b> Records", bg: "" },
  { feature: "<b>Email & WhatsApp Business</b> Integration", bg: "" },
  { feature: "<b>30</b> Automations", bg: "" },
  { feature: "<b>Mass Emails</b> with Email Insights", bg: "" },
  { feature: "<b>No-code Forms</b> for Contacts & Pipelines", bg: "" },
  { feature: "<b>Customizable Dashboards</b> with Charts and KPIs", bg: "" },
  { feature: "<b>10 Custom Fields</b> per Module", bg: "" },
  { feature: "<b>Zoho Books, Invoice,</b> and <b>Zoho Meeting</b> Integration", bg: "" },
  { feature: "<b>Google Workspace, Microsoft 365, Teams, Zoom Meeting, Mailchimp</b> and <b>X</b> Integration", bg: "" },
  { feature: "<b>Facebook, Instagram, LinkedIn, TikTok</b> Leads Ads Integration", bg: "" },
];

const biginPremier = [
  { feature: "<b>5</b> Team Pipelines", bg: "" },
  { feature: "<b>100,000</b> Records", bg: "" },
  { feature: "<b>Advanced Field Types</b>", bg: "" },
  { feature: "<b>50</b> Advanced Automations", bg: "" },
  { feature: "<b>Payment Links</b>", bg: "" },
  { feature: "<b>Stage Transition Rules</b>", bg: "" },
  { feature: "<b>Global Selling</b> with Multiple Currencies", bg: "" },
  { feature: "<b>Customizable Dashboards</b> - Target Meter", bg: "" },
  { feature: "<b>25 Custom Fields</b> per Module", bg: "" },
  { feature: "<b>Cleanup Duplicates</b>", bg: "" },

];

const bigin360 = [
  { feature: "<b>15</b> Team Pipelines", bg: "" },
  { feature: "<b>1 Million</b> Records", bg: "" },
  { feature: "<b>Email-In</b> pre-installed with <b>5 aliases</b>", bg: "" },
  { feature: "<b>100</b> Advanced Automation Rules", bg: "" },
  { feature: "<b>File Cabinet</b> pre-installed with <b>5 GB</b> storage", bg: "" },
  { feature: "<b>50 Custom Fields</b> per Module", bg: "" },
  { feature: "<b>1000 Mass Mails</b> per Day", bg: "" },
  { feature: "<b>Highest Limits</b> for Features", bg: "" },

];

// ---------- Main Component ----------
function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("annually");
  const [updatedPrices, setUpdatedPrices] = useState({
    "bigin-crm-express": { monthly: 0, annually: 0, triennially: 0 },
    "bigin-crm-premier": { monthly: 0, annually: 0, triennially: 0 },
    "bigin-crm-360": { monthly: 0, annually: 0, triennially: 0 },
  });

  const sliderRef = useRef(null);
  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Extract prices from JSON (exactly as in your original Bigin example)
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

  // Horizontal slider logic (from your Bigin example)
  useEffect(() => {
    const container = sliderRef.current;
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
    if (sliderRef.current) {
      const width = sliderRef.current.clientWidth;
      sliderRef.current.scrollTo({ left: width * index, behavior: "smooth" });
    }
  };

  // Build plan configurations (using reusable EachPlans)
  const plans = [
    {
      slug: "bigin-crm-express",
      title: "Bigin Express",
      motto: "Affordable CRM solution for small teams and growing businesses.",
      features: biginExpress,
    },
    {
      slug: "bigin-crm-premier",
      title: "Bigin Premier",
      motto: "Advanced CRM solution for scaling businesses with automation and customization.",
      featured: true,
      features: biginPremier,
    },
    {
      slug: "bigin-crm-360",
      title: "Bigin 360",
      motto: "Enterprise-grade CRM with premium features for large teams and high-volume operations.",
      features: bigin360,
    },
  ];

  // Tabs definition (like the Mail example)
  const tabs = [
    {
      label: "CRM Plans",
      content: (
        <>
         
          <div
            onMouseOver={() => {
              document.documentElement.style.overscrollBehaviorX = "none";
              document.body.style.overscrollBehaviorX = "none";
            }}
            onMouseOut={() => {
              document.documentElement.style.overscrollBehaviorX = "auto";
              document.body.style.overscrollBehaviorX = "auto";
            }}
          >
            <div
              ref={sliderRef}
              className="w-full flex overflow-x-scroll gap-4 pb-4"
              style={{ scrollbarWidth: "none" }}
            >
              {plans.map((plan) => {
                const price =
                  billingCycle === "monthly"
                    ? updatedPrices[plan.slug].monthly
                    : billingCycle === "annually"
                    ? updatedPrices[plan.slug].annually
                    : updatedPrices[plan.slug].triennially;

                const savingsText =
                  billingCycle === "monthly"
                    ? "No Savings"
                    : billingCycle === "annually"
                    ? "50% Savings"
                    : "70% Savings";

                const buyLink = `https://myaccount.nestwebhost.com/store/bigin-crm/${
                  plan.slug === "bigin-crm-360" ? "bigin-360" : plan.slug
                }?billingcycle=${billingCycle}`;

                return (
                  <div key={plan.slug} className="min-w-[300px] flex-1">
                    <EachPlans
                      primaryColor=""
                      chevronColor=""
                      height=" min-height-fit "
                      activeBtn=" bg-[#103C46] "
                      inActiveBtn=" text-[#103C46]! border-gray-300"
                      productTitle={plan.title}
                      productMoto={plan.motto}
                      featured={plan.featured || false}
                      price={price}
                      billingCycle={billingCycle}
                      buyLink={buyLink}
                      duration="user/mo"
                      buttonName="Buy Now"
                      savings={savingsText}
                    >
                      {plan.features.map((item, idx) => (
                        <ul key={idx} className="space-y-1 mt-4">
                          {item.divider ? (
                            <div className="min-h-[1px] w-full bg-gray-200 my-2" />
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
                                dangerouslySetInnerHTML={{ __html: item.feature }}
                              />
                            </li>
                          )}
                        </ul>
                      ))}
                    </EachPlans>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ),
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases />,
    },
  ];

  return (
    <section className="pt-16 bg-[#F8F9FA] " id="plans">
      <BillingCycleProvider>
        <div className="container lg:px-0!">
          {/* Heading – identical to Mail example styling */}
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className="text-center font-bold sm:font-bold leading-[44px] text-[22px] sm:text-4xl md:text-5xl mb-0"
              id="plans"
            >
              Choose Your <span className="">Bigin</span> Plan
            </h2>
            <p className="text-center text-[#393939] font-normal text-sm sm:text-lg max-w-[700px]">
              Boost productivity with Bigin by Zoho - the ultimate CRM for small
              businesses. Contact us today for seamless integration & expert guidance.
            </p>
          </div>

          {/* Tabs – exactly like the Mail example */}
          <div className="max-w-7xl mx-auto">
            <PlanTabs billingToggleClassName={"bg-[#103C46]"} tabsClassName={"bg-[#103C46]"} tabs={tabs} className="mt-4" />
          </div>
        </div>
      </BillingCycleProvider>
    </section>
  );
}

export default HostingPlans;