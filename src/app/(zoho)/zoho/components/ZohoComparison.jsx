
"use client"
import React from 'react';
import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

const ZohoPageComparisonTable = () => {
  return (
    <ComparisonTable1
      baseMonthlyPrices={{
        starter: 5,       // corresponds to index 0: Starter
        growth: 15,       // index 1: Professional
        babal: 25,        // index 2: Business
        ultimate: 50,     // index 3: Enterprise
      }}
      featuredIndex={2}   // highlights the Business plan
      planInfo={ALL_PLANS.ZOHO_PAGE}
      slugs={COMPARISON_SLUGS['zoho-page']}
      sections={ZOHO_PAGE_SECTIONS}
      billingOptions={BILLING_CONFIGS['zoho-page']}
      headerBg="bg-[#FDFDF7]"
      primaryButtonClass={"#E42527"}
      borderClass={"3px solid #E42527"}
    />
  );
};

export default ZohoPageComparisonTable;
// zohoPageComparisonData.js
export const COMPARISON_SLUGS = {
  "zoho-page": [
    "zoho-page-starter",
    "zoho-page-professional",
    "zoho-page-business",
    "zoho-page-enterprise"
  ],
};

export const ALL_PLANS = {
  ZOHO_PAGE: {
    title: [
      "Starter",
      "Professional",
      "Business",
      "Enterprise"
    ],
    description: [
      "Ideal for individuals who want a simple landing page with basic customization.",
      "For freelancers and small teams needing more design flexibility and custom domains.",
      "Best for growing businesses that require A/B testing, advanced analytics, and lead management.",
      "Enterprise-grade solution with unlimited pages, priority support, and advanced integrations."
    ],
  },
};

export const BILLING_CONFIGS = {
  "zoho-page": [
    { label: "Annually", value: "annually", divisor: 12 },
    { label: "Monthly", value: "monthly", divisor: 1 },
  ],
};

export const ZOHO_PAGE_SECTIONS = [
  {
    id: "pages_basics",
    title: "Pages & Basics",
    rows: [
      {
        label: "Landing Pages",
        values: ["1", "10", "50", "∞"],
        mixedInfinite: [false, false, false, true],
      },
      {
        label: "Pop-ups & Sticky Bars",
        values: [false, true, true, true],
      },
      {
        label: "Custom Domain",
        values: [false, true, true, true],
      },
      {
        label: "SSL Certificate",
        values: [true, true, true, true],
      },
      {
        label: "Subscribers",
        values: ["500", "10,000", "50,000", "∞"],
        mixedInfinite: [false, false, false, true],
      },
    ],
  },
  {
    id: "design_conversion",
    title: "Design & Conversion Tools",
    rows: [
      {
        label: "Drag & Drop Editor",
        values: [true, true, true, true],
      },
      {
        label: "A/B Testing",
        values: [false, false, true, true],
      },
      {
        label: "Countdown Timer",
        values: [true, true, true, true],
      },
      {
        label: "Built-in Analytics",
        values: ["Basic", "Basic", "Advanced", "Advanced"],
      },
      {
        label: "Custom Code (HTML/CSS/JS)",
        values: [false, true, true, true],
      },
    ],
  },
  {
    id: "marketing_integrations",
    title: "Marketing & Integrations",
    rows: [
      {
        label: "Email Marketing Integration",
        values: ["Basic", "Basic", "Advanced", "Advanced"],
      },
      {
        label: "Zoho CRM Sync",
        values: [false, true, true, true],
      },
      {
        label: "Payment Gateways",
        values: [false, false, true, true],
      },
      {
        label: "Webhooks & API Access",
        values: [false, false, false, true],
      },
      {
        label: "Zapier Integration",
        values: [false, true, true, true],
      },
    ],
  },
  {
    id: "support_security",
    title: "Support & Security",
    rows: [
      {
        label: "24/7 Chat Support",
        values: [false, true, true, true],
      },
      {
        label: "Phone Support",
        values: [false, false, false, true],
      },
      {
        label: "99.9% Uptime SLA",
        values: [false, true, true, true],
      },
      {
        label: "GDPR Compliance",
        values: [true, true, true, true],
      },
      {
        label: "Team Accounts",
        values: [false, false, true, true],
      },
    ],
  },
];