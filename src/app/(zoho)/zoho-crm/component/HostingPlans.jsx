"use client";

import { useBillingCycle } from "@/context/BillingCycleContext";
import React, { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { PlanGrid } from "@/components/pricing/plangrid";
import AdditionalPurchases from "./Additional";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import { BillingToggle } from "@/components/pricing/BillingToggle";



// Helper to build plan objects with dynamic prices
const buildPlans = (
  prices,
  billingCycle,
  refFrom,
  activeOffer
) => {
  const planConfigs = [
    {
      slug: "zoho-crm-standard",
      title: "CRM Standard",
      motto: "Streamline your business with Zoho CRM Standard.",
      features: zohoCRMStandard,
    },
    {
      slug: "zoho-crm-professional",
      title: "CRM Professional",
      motto: "Maximize growth and profit with Zoho CRM Professional.",
      features: zohoCRMProfessional,
    },
    {
      slug: "zoho-crm-enterprise",
      title: "CRM Enterprise",
      motto: "Boost efficiency and growth with Zoho CRM Enterprise.",
      featured: true,
      features: zohoCRMEnterprise,
    },
    {
      slug: "zoho-crm-ultimate",
      title: "CRM Ultimate",
      motto: "Achieve peak potential with Zoho CRM Ultimate.",
      features: zohoCRMUltimate,
    },
  ];

  return planConfigs.map((config) => {
    const price = prices[config.slug]?.[billingCycle] ?? 0;
    const isOffer = refFrom === activeOffer;
    const savings =
      billingCycle === "monthly"
        ? isOffer
          ? "10% Savings"
          : "No Savings"
        : billingCycle === "annually"
        ? isOffer
          ? "60% Savings"
          : "50% Savings"
        : isOffer
        ? "80% Savings"
        : "70% Savings";

    const buyLink = `https://myaccount.nestwebhost.com/store/zoho-crm/${config.slug}?billingcycle=${billingCycle}${
      refFrom ? `&promocode=${refFrom.toUpperCase()}` : ""
    }`;

    return {
      ...config,
      price,
      billingCycle,
      buyLink,
      savings,
      offer: isOffer ? "active" : "inactive",
    };
  });
};

function HostingPlans() {
  const { billingCycle } = useBillingCycle();
  const refFrom = "none";
  const activeOffer = "nestnew81";

  // Fetch prices from WHMCS JSON
  const [priceMap, setPriceMap] = React.useState({
    "zoho-crm-standard": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-professional": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-enterprise": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-crm-ultimate": { monthly: 0, annually: 0, triennially: 0 },
  });

  useMemo(() => {
    const data = whmcsData.products.product;
    const newPrices = { ...priceMap };
    data.forEach((item) => {
      if (item.slug in newPrices) {
        newPrices[item.slug] = {
          monthly: item.pricing.NPR.monthly,
          annually: item.pricing.NPR.annually,
          triennially: item.pricing.NPR.triennially,
        };
      }
    });
    setPriceMap(newPrices);
  }, []);

  // Build plan objects for the current billing cycle
  const mainPlans = useMemo(
    () => buildPlans(priceMap, billingCycle, refFrom, activeOffer),
    [priceMap, billingCycle]
  );

  // Tabs configuration
  const tabs = [
    {
      label: "Email & Collaboration Suite",
      content: <PlanGrid plans={mainPlans} />,
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases />,
    },
  ];

  return (
    <section className="my-16  container mx-auto">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl mb-2">
          Choose the Best{" "}
          <span className="bg-[#2267ee] text-transparent bg-clip-text">
            Zoho CRM
          </span>{" "}
          for Your Business
        </h2>
        <p className="text-[#424B57] text-sm sm:text-base md:text-lg">
          Find the perfect plan to simplify your sales operations and accelerate
          deal closures.
        </p>
      </div>


      {/* Tabs + Content */}
      <PlanTabs tabs={tabs} className="mt-4" />
    </section>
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

];
