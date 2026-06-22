"use client";
import React, { useMemo, useEffect, useState } from "react";
import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import whmcsData from "../../../../../data/whmcs.json";

// --- Static data extracted from your original component ---
const ALL_PLANS = {
  GOOGLE_WORKSPACE: {
    title: [
      "Business Starter",
      "Business Standard",
      "Business Plus",
      "Enterprise"
    ],
    description: [
      "Professional email, 30 GB storage, and basic admin controls.",
      "Enhanced storage, larger meetings, and advanced collaboration.",
      "More storage, security, and eDiscovery tools.",
      "Unlimited storage, advanced security, and full enterprise features."
    ]
  }
};

const COMPARISON_SLUGS = {
  "google-workspace": [
    "google-workspace-starter",
    "google-workspace-standard",
    "google-workspace-plus",
    "google-workspace-enterprise"
  ]
};

const BILLING_CONFIGS = {
  "google-workspace": [
    { label: "Annually", value: "annually", divisor: 12 },
    // { label: "Monthly", value: "monthly", divisor: 1 }
  ]
};

const GOOGLE_WORKSPACE_SECTIONS = [
  {
    id: "all_features",
    title: "Features",
    rows: [
      { label: "Cloud Storage",       values: ["30 GB", "2 TB", "5 TB", "Unlimited"] },
      { label: "Google Mail",         values: [true, true, true, true] },
      { label: "Google Calendar",     values: [true, true, true, true] },
      { label: "Google Meet",         values: [true, true, true, true] },
      { label: "Google Chat",         values: [true, true, true, true] },
      { label: "Google Docs",         values: [true, true, true, true] },
      { label: "Google Sheets",       values: [true, true, true, true] },
      { label: "Google Slides",       values: [true, true, true, true] },
      { label: "Google TV",           values: [true, true, true, true] },
      { label: "Security & Admin",    values: ["Basic", "Standard", "Enhanced", "Enhanced"] },
      { label: "Endpoint Management", values: ["Standard", "Standard", "Advanced", "Advanced"] },
      { label: "Smart Search",        values: [false, true, true, true] },
      { label: "Vault for eDiscovery",values: [false, false, true, true] },
      { label: "Backup options",      values: [false, false, false, true] }
    ]
  }
];

const GoogleWorkspaceComparisonTable = () => {
  // Start with placeholder monthly prices; we'll update after fetch
  const [monthlyPrices, setMonthlyPrices] = useState({
    starter: 666,      // Business Starter
    standard: 0,       // Business Standard (will be fetched)
    plus: 0,           // Business Plus (will be fetched)
    enterprise: null   // Enterprise has custom pricing
  });

  useEffect(() => {
    const data = whmcsData?.products?.product;
    if (!data) return;

    const newPrices = { ...monthlyPrices };
    data.forEach((item) => {
      if (item.slug === "gsuite-business-standard") {
        newPrices.standard = item.pricing.NPR.monthly;
      } else if (item.slug === "gsuite-business-plus") {
        newPrices.plus = item.pricing.NPR.monthly;
      }
    });
    setMonthlyPrices(newPrices);
  }, []);

  return (
    <ComparisonTable1
      baseMonthlyPrices={monthlyPrices}
      featuredIndex={2}            // highlight Business Plus (index 2)
      planInfo={ALL_PLANS.GOOGLE_WORKSPACE}
      slugs={COMPARISON_SLUGS["google-workspace"]}
      sections={GOOGLE_WORKSPACE_SECTIONS}
      billingOptions={BILLING_CONFIGS["google-workspace"]}
      headerBg="bg-[#EBF1FF]"
      primaryButtonClass="#1A73E8"   // fix to a proper class if needed
      borderClass="3px solid #1A326D"
      secondaryButtonClassName={" bg-white! text-[#2A446F]! "}
      tabsContainerClass={" bg-[#1A73E8]/10! "}
    />
  );
};

export default GoogleWorkspaceComparisonTable;