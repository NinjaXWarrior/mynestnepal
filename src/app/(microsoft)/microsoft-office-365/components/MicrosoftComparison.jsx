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
    planName: "Business Basic",
    suitableFor: "Per Month",
    price: {
      monthly: 250,
      annually: 3000,
      triennially: 9000,
    },
    renewal: "2027",
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/microsoft-office-365/business-basic",
    features: [
      // Storage
      "1 TB",
      "50 GB Mailbox",
      // Communication
      "Secure & Professional",
      "Up to 300 Users",
      "Shared & Available",
      // Collaborate
      "Available",
      "Available",
      "Available",
      "Available",
      "-",
      "-",
      "-",
      // Control
      "Basic",
      "Daily Automated",
      "Basic",
      "Standard",
      "Basic",
      "-",
      "-",
      "-",
      "-",
      // Nest Support
      "24/7",
      "14 Day",
    ],
  },
  {
    planName: "Business Standard",
    suitableFor: "Per Month",
    price: {
      monthly: 1649,
      annually: 19788,
      triennially: 59364,
    },
    renewal: "2027",
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/microsoft-office-365/business-standard",
    features: [
      // Storage
      "1 TB",
      "50 GB Mailbox",
      // Communication
      "Secure & Professional",
      "Up to 300 Users",
      "Shared & Available",
      // Collaborate
      "Available",
      "Available",
      "Available",
      "Available",
      "Available (PC Only)",
      "Available (PC Only)",
      "-",
      // Control
      "Enhanced",
      "Daily Automated",
      "Enhanced",
      "Standard",
      "Basic",
      "Available",
      "-",
      "-",
      "-",
      // Nest Support
      "24/7",
      "14 Day",
    ],
  },
  {
    planName: "Business Premium",
    suitableFor: "Per Month",
    price: {
      monthly: 3599,
      annually: 43188,
      triennially: 129564,
    },
    renewal: "2027",
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/microsoft-office-365/business-premium",
    features: [
      // Storage
      "1 TB",
      "50 GB Mailbox",
      // Communication
      "Secure & Professional",
      "Up to 300 Users",
      "Shared & Available",
      // Collaborate
      "Available",
      "Available",
      "Available",
      "Available",
      "Available (PC Only)",
      "Available (PC Only)",
      "-",
      // Control
      "Advanced",
      "Daily Automated",
      "Advanced",
      "Advanced",
      "Advanced",
      "-",
      "Available",
      "-",
      "-",
      // Nest Support
      "24/7",
      "14 Day",
    ],
  },
  {
    planName: "Apps for business",
    suitableFor: "Per Month",
    price: {
      monthly: 1349,
      annually: 16188,
      triennially: 48564,
    },
    renewal: "2027",
    planLink: "https://myaccount.nestwebhost.com/index.php?rp=/store/microsoft-office-365/apps-for-business",
    features: [
      // Storage
      "1 TB",
      "50 GB Mailbox",
      // Communication
      "-",
      "-",
      "-",
      // Collaborate
      "Available",
      "Available",
      "Available",
      "-",
      "Available",
      "Available",
      "Available",
      // Control
      "-",
      "Daily Automated",
      "-",
      "Anycast",
      "CageFS Isolated",
      "-",
      "-",
      "24/7 Threat Guard",
      "-",
      // Nest Support
      "24/7",
      "14 Day",
    ],
  },
];

const CRM_FEATURES = [
  // Storage
  "Cloud Storage",
  "Mail Storage",
  // Communication
  "Email",
  "Meetings/Video Calls",
  "Calendar/Scheduling",
  // Collaborate
  "Word",
  "Excel",
  "Powerpoint",
  "SharePoint Site",
  "Access",
  "Professional Publication",
  "Notebook",
  // Control
  "Security",
  "Backup",
  "Admin Control",
  "Endpoint Management",
  "Data Protection & Compliance",
  "Appointment Scheduling",
  "Identity & Access Management",
  "Intelligent Security Management",
  "24/7 Threat Guard",
  // Nest Support
  "Expert Support",
  "Money Back Guarantee*",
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
export default function MicrosoftComparison() {
  const [billingCycle, setBillingCycle] = useState("annually");

  return (
    <div>
      {/* The reusable comparison section */}
      <ComparisonSection
        plans={CRM_PLANS}
        features={CRM_FEATURES}
        billingCycle={billingCycle}
        currencySymbol="Rs "
        savingsMap={SAVINGS_MAP}
        termLabelMap={TERM_LABEL_MAP}
        renewalDateString={getRenewalDate(billingCycle)}
        headerTitle="Microsoft Office 365 Plans"
        colsOnDesktop={4}
        colsOnMobile={1}
        buttonLabel="Select Plan"
      />
    </div>
  );
}
