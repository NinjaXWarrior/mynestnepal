"use client";

import ComparisonSection from "@/components/reusables/ReusableComparison";
import { useState } from "react";

// ─── Billing helper (same as your mail example) ──────────────────────────────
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

// ─── Static plan data (converted from your earlier Zoho Page design) ────────
const ZOHO_PAGE_PLANS = [
  {
    planName: "Starter",
    price: {
      monthly: 500,         // example: ₹500/mo
      annually: 4800,       // ₹400/mo
      triennially: 10800,   // ₹300/mo
    },
    planLink: "#",
    features: [
      "1",              // Landing Pages
      "-",              // Pop-ups & Sticky Bars
      "-",              // Custom Domain
      "✓",              // SSL Certificate
      "500",            // Subscribers
      "✓",              // Drag & Drop Editor
      "-",              // A/B Testing
      "✓",              // Countdown Timer
      "Basic",          // Built-in Analytics
      "-",              // Custom Code
      "Basic",          // Email Marketing
      "-",              // Zoho CRM Sync
      "-",              // Payment Gateways
      "-",              // Webhooks & API
      "-",              // Zapier Integration
      "-",              // 24/7 Chat Support
      "-",              // Phone Support
      "-",              // 99.9% Uptime SLA
      "✓",              // GDPR Compliance
      "-",              // Team Accounts
    ],
  },
  {
    planName: "Professional",
    price: {
      monthly: 1500,
      annually: 14400,
      triennially: 32400,
    },
    planLink: "#",
    features: [
      "10",             // Landing Pages
      "✓",              // Pop-ups & Sticky Bars
      "✓",              // Custom Domain
      "✓",              // SSL Certificate
      "10,000",         // Subscribers
      "✓",              // Drag & Drop Editor
      "-",              // A/B Testing
      "✓",              // Countdown Timer
      "Basic",          // Built-in Analytics
      "✓",              // Custom Code
      "Basic",          // Email Marketing
      "✓",              // Zoho CRM Sync
      "-",              // Payment Gateways
      "-",              // Webhooks & API
      "✓",              // Zapier Integration
      "✓",              // 24/7 Chat Support
      "-",              // Phone Support
      "✓",              // 99.9% Uptime SLA
      "✓",              // GDPR Compliance
      "-",              // Team Accounts
    ],
  },
  {
    planName: "Business",
    price: {
      monthly: 2500,
      annually: 24000,
      triennially: 54000,
    },
    planLink: "#",
    features: [
      "50",             // Landing Pages
      "✓",
      "✓",
      "✓",
      "50,000",
      "✓",
      "✓",              // A/B Testing
      "✓",
      "Advanced",        // Analytics
      "✓",
      "Advanced",        // Email Marketing
      "✓",
      "✓",              // Payment Gateways
      "-",              // Webhooks & API
      "✓",
      "✓",
      "-",
      "✓",
      "✓",
      "✓",              // Team Accounts
    ],
  },
  {
    planName: "Enterprise",
    price: {
      monthly: 5000,
      annually: 48000,
      triennially: 108000,
    },
    planLink: "#",
    features: [
      "Unlimited",      // Landing Pages
      "✓",
      "✓",
      "✓",
      "Unlimited",      // Subscribers
      "✓",
      "✓",
      "✓",
      "Advanced",
      "✓",
      "Advanced",
      "✓",
      "✓",
      "✓",              // Webhooks & API
      "✓",
      "✓",
      "✓",              // Phone Support
      "✓",
      "✓",
      "✓",              // Team Accounts
    ],
  },
];

// Flat list of feature labels (in the same order as the arrays above)
const ZOHO_PAGE_FEATURES = [
  "Landing Pages",
  "Pop-ups & Sticky Bars",
  "Custom Domain",
  "SSL Certificate",
  "Subscribers",
  "Drag & Drop Editor",
  "A/B Testing",
  "Countdown Timer",
  "Built-in Analytics",
  "Custom Code (HTML/CSS/JS)",
  "Email Marketing Integration",
  "Zoho CRM Sync",
  "Payment Gateways",
  "Webhooks & API Access",
  "Zapier Integration",
  "24/7 Chat Support",
  "Phone Support",
  "99.9% Uptime SLA",
  "GDPR Compliance",
  "Team Accounts",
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

// ─── Page component ──────────────────────────────────────────────────────────
export default function ZohoPageComparison() {
  const [billingCycle, setBillingCycle] = useState("annually");

  return (
    <div>
      <ComparisonSection
        plans={ZOHO_PAGE_PLANS}
        features={ZOHO_PAGE_FEATURES}
        billingCycle={billingCycle}
        currencySymbol="रू."        // or "$" / "₹"
        savingsMap={SAVINGS_MAP}
        termLabelMap={TERM_LABEL_MAP}
        renewalDateString={getRenewalDate(billingCycle)}
        headerTitle="Zoho Pages"
        colsOnDesktop={4}           // adjust as needed
        colsOnMobile={1}
        buttonLabel="Select Plan"
        buttonClassName="hover:bg-[#E42527] hover:border-[#E42527]"
      />
    </div>
  );
}