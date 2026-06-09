"use client";

import ComparisonSection from "@/components/reusables/ReusableComparison";
import { useState } from "react";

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

// ─── Static plan data ─────────────────────────────────────────────────────────
const CRM_PLANS = [
  {
    planName: "CRM Standard",
    price: {
      monthly: 1200,
      annually: 11520,
      triennially: 25920,
    },
    planLink:
      "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka",
    features: [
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
    planName: "CRM lorem",
    price: {
      monthly: 2400,
      annually: 23040,
      triennially: 51840,
    },
    planLink:
      "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro",
    features: [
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
    planName: "CRM lorem",
    price: {
      monthly: 4800,
      annually: 46080,
      triennially: 103680,
    },
    planLink:
      "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
    features: [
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
    planName: "CRM lorem",
    price: {
      monthly: 8000,
      annually: 76800,
      triennially: 172800,
    },
    planLink:
      "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal",
    features: [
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
];

const CRM_FEATURES = [
  // "Websites",
  // "NVMe SSD Storage",
  // "Bandwidth",
  // "Backups",
  // "MySQL Databases",
  // "Free SSL Certificate",
  // "Email Accounts",
  // "cPanel + 1-Click Install",
  // "Managed WordPress",
  // "Multiple PHP Versions",
  // "PHP, Node.js & Python Support",
  // "Free Website Migration",
  // "24/7 Support",
  // "Data Centers",
  // "99.9% Uptime",
  // "LVE RAM",
  // "Free .COM/.NET/.ORG Domain",
  // "Anycast Nameservers",
  // "SSH Access",
  // "Google Workspace Account",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
  "Lorem ipsum",
];

const BILLING_CYCLES = [
  { value: "monthly", label: "Monthly" },
  { value: "annually", label: "Annually" },
  { value: "triennially", label: "3 Years" },
];

const SAVINGS_MAP = {
  monthly: "nothing",
  annually: "50%",
  triennially: "70%",
};

const TERM_LABEL_MAP = {
  monthly: "Monthly",
  annually: "1 Year",
  triennially: "3 Year",
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ZohoComparison() {
  const [billingCycle, setBillingCycle] = useState("annually");

  return (
    <div>
      {/* The reusable comparison section */}
      <ComparisonSection
        plans={CRM_PLANS}
        features={CRM_FEATURES}
        billingCycle={billingCycle}
        currencySymbol="रू."
        savingsMap={SAVINGS_MAP}
        termLabelMap={TERM_LABEL_MAP}
        renewalDateString={getRenewalDate(billingCycle)}
        headerTitle=" Compare Plans and Features"
        colsOnDesktop={3}
        colsOnMobile={1}
        buttonLabel="Select Plan"
        buttonClassName="hover:bg-[#E42527] hover:border-[#E42527]"
      />
    </div>
  );
}
