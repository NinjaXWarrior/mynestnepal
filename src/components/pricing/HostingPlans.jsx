"use client";

import { useBillingCycle } from "@/context/BillingCycleContext";
import React, { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import AdditionalPurchases from "./Additional";
import { PlanTabs } from "./PlansTabs";
import { PlanGrid } from "./plangrid";

// Feature lists (unchanged)
const zohoCRMStandard = [ /* ... same as before */ ];
const zohoCRMProfessional = [ /* ... same */ ];
const zohoCRMEnterprise = [ /* ... same */ ];
const zohoCRMUltimate = [ /* ... same */ ];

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
      content: <PlanGrid  plans={mainPlans} />,
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases />,
    },
  ];

  return (
    <section className="my-16 container mx-auto">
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

      {/* Billing Cycle Toggle (unchanged) */}
      <div className="flex justify-end mt-6">
        <BillingToggle /> {/* extracted to separate component if needed */}
      </div>

      {/* Tabs + Content */}
      <PlanTabs tabs={tabs} className="mt-4" />
    </section>
  );
}

export default HostingPlans;