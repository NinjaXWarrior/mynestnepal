"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import { useState, useMemo } from "react";

// ─── Billing cycle helpers ────────────────────────────────────────────────────
function getRenewalDate(billingCycle) {
  const now = new Date();
  const d = new Date(now);
  if (billingCycle === "monthly") d.setMonth(d.getMonth() + 1);
  else if (billingCycle === "annually") d.setFullYear(d.getFullYear() + 1);
  else if (billingCycle === "triennially") d.setFullYear(d.getFullYear() + 3);
  return d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ─── Static plan data (same as before) ────────────────────────────────────────
const CRM_PLANS = [
  {
    planName: "CRM Standard",
    price: { monthly: 1200, annually: 11520, triennially: 25920 },
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka",
    features: [
      "1", "5 GB", "Unlimited", "Weekly", "10", "✓", "10", "✓", "✓", "✓",
      "✓", "✓", "✓", "Single", "✓", "2 GB", "-", "-", "-", "-"
    ],
  },
  {
    planName: "CRM lorem",
    price: { monthly: 2400, annually: 23040, triennially: 51840 },
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro",
    features: [
      "5", "Unlimited", "Unlimited", "Daily", "30", "✓", "50", "✓", "✓", "✓",
      "✓", "✓", "✓", "Single", "✓", "2 GB", "-", "-", "✓", "-"
    ],
  },
  {
    planName: "CRM lorem",
    price: { monthly: 4800, annually: 46080, triennially: 103680 },
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
    features: [
      "Unlimited", "Unlimited", "Unlimited", "Daily", "Unlimited", "Unlimited",
      "Unlimited", "✓", "✓", "✓", "✓", "✓", "✓", "Multiple", "✓", "2 GB",
      "✓", "✓", "✓", "-"
    ],
  },
  {
    planName: "CRM lorem",
    price: { monthly: 8000, annually: 76800, triennially: 172800 },
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
    features: [
      "Unlimited", "Unlimited", "Unlimited", "Daily", "Unlimited", "Unlimited",
      "Unlimited", "✓", "✓", "✓", "✓", "✓", "✓", "Multiple", "✓", "4 GB",
      "✓", "✓", "✓", "✓"
    ],
  },
];

// ─── Feature headers (used to build the sections) ─────────────────────────────
const CRM_FEATURE_LABELS = [
  "Lorem ipsum 1", "Lorem ipsum 2", "Lorem ipsum 3", "Lorem ipsum 4",
  "Lorem ipsum 5", "Lorem ipsum 6", "Lorem ipsum 7", "Lorem ipsum 8",
  "Lorem ipsum 9", "Lorem ipsum 10", "Lorem ipsum 11", "Lorem ipsum 12",
  "Lorem ipsum 13", "Lorem ipsum 14", "Lorem ipsum 15", "Lorem ipsum 16",
  "Lorem ipsum 17", "Lorem ipsum 18", "Lorem ipsum 19",
];

// ─── Billing configuration ────────────────────────────────────────────────────
const BILLING_OPTIONS = [
  { label: "Annually",  value: "annually",    divisor: 12 },
  { label: "Triennaly",   value: "triennially", divisor: 36 },
];

const SAVINGS_MAP = {
  monthly: "nothing",
  annually: "50%",
  triennially: "70%",
};

// ─── Additional meta ──────────────────────────────────────────────────────────
const CURRENCY_SYMBOL = "रू.";
const HEADER_TITLE = "Lorem";
const BUTTON_LABEL = "Select Plan";
const COLS_DESKTOP = 3;
const COLS_MOBILE = 1;

// ─── Transform plans into ComparisonTable1‑compatible shape ─────────────────
function buildPlanInfo(plans) {
  return {
    title: plans.map((p) => p.planName),
    description: plans.map((p) => ""), // no descriptions in original; can add
  };
}

function buildSections(featureLabels, plans) {
  // You can group features logically; here we keep one big section
  const rows = featureLabels.map((label, idx) => ({
    label,
    values: plans.map((plan) => plan.features[idx]),
  }));

  return [{ id: "all_features", title: "Features", rows }];
}

// ─── Page component ──────────────────────────────────────────────────────────
export default function ZoomComparison() {
  const [billingCycle, setBillingCycle] = useState("annually");

  // Memoize the dynamic data so it only recomputes when needed
  const planInfo = useMemo(() => buildPlanInfo(CRM_PLANS), []);
  const sections = useMemo(() => buildSections(CRM_FEATURE_LABELS, CRM_PLANS), []);

  // Get the prices for the selected billing cycle
  const baseMonthlyPrices = useMemo(() => {
    const prices = {};
    CRM_PLANS.forEach((plan, idx) => {
      prices[`plan_${idx}`] = plan.price[billingCycle];
    });
    return prices;
  }, [billingCycle]);

  return (
    <ComparisonTable1
      // ─── Core props (same as Zoho) ──────────────────────────
      baseMonthlyPrices={baseMonthlyPrices}
      featuredIndex={1} // highlight second plan
      planInfo={planInfo}
      slugs={CRM_PLANS.map((p) => p.planLink)} // use slugs for links
      sections={sections}
      billingOptions={BILLING_OPTIONS}
      headerBg="bg-[#FFFFFF]"
      primaryButtonClass="#0B5CFF" // fixed class
      borderClass="3px solid #0B5CFF"
      currencySymbol={CURRENCY_SYMBOL}
      savingsMap={SAVINGS_MAP}
      renewalDateString={getRenewalDate(billingCycle)}
      headerTitle={HEADER_TITLE}
      colsOnDesktop={COLS_DESKTOP}
      colsOnMobile={COLS_MOBILE}
      buttonLabel={BUTTON_LABEL}
      primaryButtonClassName={"bg-[#0B5CFF]"}
      secondaryButtonClassName={" bg-white! text-[#0B5CFF]! "}
      tabsContainerClass={"bg-[#0B5CFF]/10!"}
      containerClassName={"bg-white rounnded-b-2xl!"}

    />
  );
}