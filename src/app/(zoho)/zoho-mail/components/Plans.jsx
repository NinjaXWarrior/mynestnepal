"use client";

import React, { useState, useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { PlanGrid } from "@/components/pricing/plangrid";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

// ---------- Feature lists (unchanged) ----------
const mailLite5 = [
  { feature: "<b>5 GB</b> Mail Storage per user", bg: "" },
  { feature: "<b>Email</b> Routing", bg: "" },
  { feature: "<b>Email and Folder</b> Sharing", bg: "" },
  { feature: "<b>Streams</b> - Collaboration Tool", bg: "" },
  { feature: "<b>Offline</b> Access", bg: "" },
  { feature: "<b>Email</b> Recall", bg: "" },
  { feature: "<b>eWidget</b> and Developer Space", bg: "" },
  { feature: "<b>Tasks, Notes</b> and Bookmarks", bg: "" },
  { feature: "<b>Huge Attachments</b> up to 250 MB", bg: "" },
  { feature: "<b>Exchange</b> ActiveSync", bg: "" },
  { feature: "<b>Mobile Apps</b> for iOS and Android", bg: "" },
  { feature: "<b>Shared</b> Calendars", bg: "" },
  { feature: "<b>Group</b> Calendars", bg: "" },
  { feature: "<b>Appointment</b> Scheduling", bg: "" },
  { feature: "<b>Calendar</b> Sync", bg: "" },
  { feature: "<b>Calendar</b> on Mobile", bg: "" },
  { feature: "<b>Resource</b> Booking", bg: "" },
];

const mailLite10 = [
  { feature: "<b>10 GB</b> Mail Storage per user", bg: "" },
  { feature: "<b>Email</b> Routing", bg: "" },
  { feature: "<b>Email and Folder</b> Sharing", bg: "" },
  { feature: "<b>Streams</b> - Collaboration Tool", bg: "" },
  { feature: "<b>Offline</b> Access", bg: "" },
  { feature: "<b>Email</b> Recall", bg: "" },
  { feature: "<b>eWidget</b> and Developer Space", bg: "" },
  { feature: "<b>Tasks, Notes</b> and Bookmarks", bg: "" },
  { feature: "<b>Huge Attachments</b> up to 250 MB", bg: "" },
  { feature: "<b>Exchange</b> ActiveSync", bg: "" },
  { feature: "<b>Mobile Apps</b> for iOS and Android", bg: "" },
  { feature: "<b>Shared</b> Calendars", bg: "" },
  { feature: "<b>Group</b> Calendars", bg: "" },
  { feature: "<b>Appointment</b> Scheduling", bg: "" },
  { feature: "<b>Calendar</b> Sync", bg: "" },
  { feature: "<b>Calendar</b> on Mobile", bg: "" },
  { feature: "<b>Resource</b> Booking", bg: "" },
];

const mailPremium = [
  { feature: "<b>Email Hosting</b> for Multiple Domains", bg: "" },
  { feature: "<b>Domain</b> Aliases", bg: "" },
  { feature: "<b>Email</b> Routing", bg: "" },
  { feature: "<b>Email and Folder</b> Sharing", bg: "" },
  { feature: "<b>Streams</b> - Collaboration Tool", bg: "" },
  { feature: "<b>Offline</b> Access", bg: "" },
  { feature: "<b>SecurePass</b> Email", bg: "" },
  { feature: "<b>Email</b> Recall", bg: "" },
  { feature: "<b>eWidget</b> and Developer Space", bg: "" },
  { feature: "<b>Tasks, Notes</b> and Bookmarks", bg: "" },
  { feature: "<b>IMAP/POP</b> Access in Email Clients", bg: "" },
  { feature: "<b>Huge Attachments</b> up to 1 GB", bg: "" },
  { feature: "<b>Exchange</b> ActiveSync", bg: "" },
  { feature: "<b>Mobile Apps</b> for iOS and Android", bg: "" },
  { feature: "<b>Shared</b> Calendars", bg: "" },
  { feature: "<b>Group</b> Calendars", bg: "" },
  { feature: "<b>Appointment</b> Scheduling", bg: "" },
];

// ---------- Helper to build plan objects ----------
const buildPlans = (prices, billingCycle) => {
  const planConfigs = [
    {
      slug: "zoho-mail-lite",
      title: "Mail Lite - 5 GB",
      motto:
        "Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective.",
      features: mailLite5,
    },
    {
      slug: "mail-lite-10-gb",
      title: "Mail Lite - 10 GB",
      motto:
        "Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster.",
      featured: true,
      features: mailLite10,
    },
    {
      slug: "zoho-mail-premium",
      title: "Mail Premium - 50 GB",
      motto:
        "Unlock next-level teamwork with Zoho and collaborate in real-time, automate tasks, and boost productivity - all within the Zoho suite.",
      features: mailPremium,
    },
  ];

  return planConfigs.map((config) => {
    const price = prices[config.slug]?.[billingCycle] ?? 0;
    const savings =
      billingCycle === "annually" ? "25% Savings" : "40% Savings";

    const buyLink = `https://myaccount.nestwebhost.com/store/zoho-mail/${config.slug}?billingcycle=${billingCycle}`;

    return {
      ...config,
      price,
      billingCycle,
      buyLink,
      savings,
      offer: "inactive", // no promo code
      duration: "user/mo",
      buttonName: "Buy Now",
    };
  });
};

// ---------- Main Component ----------
function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  // Fetch prices from WHMCS JSON
  const [priceMap, setPriceMap] = useState({
    "zoho-mail-lite": { annually: 0, triennially: 0 },
    "mail-lite-10-gb": { annually: 0, triennially: 0 },
    "zoho-mail-premium": { annually: 0, triennially: 0 },
  });

  useMemo(() => {
    const data = whmcsData.products.product;
    const newPrices = { ...priceMap };
    data.forEach((item) => {
      const slug = item.slug;
      const pricing = item.pricing?.NPR;
      if (!pricing) return;

      if (slug in newPrices) {
        newPrices[slug] = {
          annually: pricing.annually || 0,
          triennially: pricing.triennially || pricing.annually * 2.5, // fallback
        };
      }
    });
    setPriceMap(newPrices);
  }, []);

  const plans = useMemo(
    () => buildPlans(priceMap, billingCycle),
    [priceMap, billingCycle]
  );

  // Tabs configuration (same as CRM)
  const tabs = [
    {
      label: "Email & Collaboration Suite",
      content: <PlanGrid cardClassName={" lg:grid-cols-3! xl:grid-cols-3!"} plans={plans} />,
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases />, // ensure this component exists or create a placeholder
    },
  ];

  return (
    <section className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden" id="plans">
      <BillingCycleProvider>
      <div className="container mx-auto">
        {/* Heading */}
        <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
          <h2 className="text-center font-bold text-2xl sm:text-4xl md:text-5xl">
            Choose the Best{" "}
            <span className="bg-[#2267ee] text-transparent bg-clip-text">
              Zoho Mail
            </span>{" "}
            for Your Business
          </h2>
          <p className="text-center text-[#424B57] text-sm sm:text-base md:text-lg max-w-3xl">
            Select the perfect plan to optimize email management and enhance
            teamwork.
          </p>
        </div>


        <PlanTabs tabs={tabs} className="mt-4" />
      </div>
      </BillingCycleProvider>
    </section>
  );
}

export default Plans;