// app/hosting/page.tsx (or your path)
"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import whmcsData from "../../../../../data/whmcs.json";

import { schoolbellFont } from "@/components/font/schoolbell";
import Image from "next/image";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import { PlanGrid } from "@/components/pricing/plangrid";
import AdditionalPurchases from "@/app/(zoho)/zoho-crm/component/Additional";
import { BillingCycleProvider } from "@/context/BillingCycleContext";

// ==========================================
// Feature lists (all included, unchanged)
// ==========================================
const webEssential = [
  { feature: "<b>Standard</b> Performance", bg: "" },
  { feature: "<b>1</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unmetered</b> Bandwidth", bg: "" },
  { feature: "<b>Weekly Backups</b>", bg: "" },
  { feature: "<b>5</b> MySQL Databases", bg: "" },
  { feature: "<b>Free</b> SSL Certificate", bg: "" },
  { feature: "<b>10</b> E-mail Accounts", bg: "" },
  { feature: "<b>DA</b> Control Panel", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Single</b> Data Center", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>2GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>File Limit: 1,00,000</b>", bg: "bg-[#BBFFAA]" },
];

const webPlus = [
  { feature: "<b>Standard</b> Performance", bg: "" },
  { feature: "<b>5</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unmetered</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>10</b> MySQL Databases", bg: "" },
  { feature: "<b>Free</b> SSL Certificate", bg: "" },
  { feature: "<b>25</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel</b> Control Panel", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Single</b> Data Center", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>2GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>File Limit: 2,50,000</b>", bg: "bg-[#BBFFAA]" },
];

const webPro = [
  { feature: "<b>Boosted</b> Performance", bg: "" },
  { feature: "<b>Unlimited</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unmetered</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>25</b> MySQL Databases", bg: "" },
  { feature: "<b>Unlimited Free</b> SSL Certificate", bg: "" },
  { feature: "<b>25</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel</b> Control Panel + 1-Click Installer", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Multiple</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>4GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>File Limit: 2,50,000</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Python/Node.js Support</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Free .COM/.NET/.ORG Domain</b>", bg: "bg-[#BBFFAA]" },
];

const webUltimate = [
  { feature: "<b>Boosted</b> Performance", bg: "" },
  { feature: "<b>Unlimited</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unmetered</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>Unlimited</b> MySQL Databases", bg: "" },
  { feature: "<b>Free</b> SSL Certificate", bg: "" },
  { feature: "<b>Unlimited</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel</b> Control Panel + 1-Click Installer", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Multiple</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>4GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>File Limit: 5,00,000</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Python/Node.js Support</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Free .COM/.NET/.ORG Domain</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>5x Faster</b>", bg: "bg-[#BBFFAA]" },
];

const featuresBySlug = {
  "web-essential": webEssential,
  "web-plus": webPlus,
  "web-pro": webPro,
  "web-ultimate": webUltimate,
};

// Plan configuration
const planConfigs = [
  {
    slug: "web-essential",
    title: "Web Essential",
    motto: "Affordable web hosting for individuals and small businesses.",
  },
  {
    slug: "web-plus",
    title: "Web Plus",
    motto: "Enhanced rich-features for growing businesses and organizations.",
  },
  {
    slug: "web-pro",
    title: "Web Pro",
    motto: "Advanced tools for ambitious entrepreneurs for their success.",
    featured: true,
  },
  {
    slug: "web-ultimate",
    title: "Web Ultimate",
    motto:
      "Unparalleled performance and unlimited resources for power users.",
  },
];

function HostingPlans() {
  const searchParams = useSearchParams();
  const plansFilter = searchParams.get("plans"); // e.g., "web_essential"
  const refFrom = "none";
  const activeOffer = "nestraksha";
  const [billingCycle, setBillingCycle] = useState("triennially");

  // Fixed: use useEffect instead of useMemo for side effects
  const [priceMap, setPriceMap] = useState({
    "web-essential": { monthly: 0, annually: 0, triennially: 0 },
    "web-plus": { monthly: 0, annually: 0, triennially: 0 },
    "web-pro": { monthly: 0, annually: 0, triennially: 0 },
    "web-ultimate": { monthly: 0, annually: 0, triennially: 0 },
  });

  useEffect(() => {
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
  const plans = useMemo(() => {
    return planConfigs
      .filter((config) => {
        if (!plansFilter) return true;
        return config.slug === plansFilter.replace(/_/g, "-");
      })
      .map((config) => {
        const prices = priceMap[config.slug];
        const price =
          billingCycle === "monthly"
            ? prices.monthly
            : billingCycle === "annually"
            ? prices.annually
            : prices.triennially;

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

        const buyLink = `https://myaccount.nestwebhost.com/store/web-hosting/${config.slug}?billingcycle=${billingCycle}${
          refFrom ? "&promocode=" + refFrom.toUpperCase() : ""
        }`;

        return {
          ...config,
          price,
          billingCycle,
          buyLink,
          savings,
          offer: isOffer ? "active" : "inactive",
          features: featuresBySlug[config.slug],
        };
      });
  }, [priceMap, billingCycle, plansFilter]);

  // Tabs configuration (like the Zoho CRM example)
  const tabs = [
    {
      label: "Web Hosting Plans",
      content: <PlanGrid plans={plans} />,
    },
    {
      label: "Additional Purchases",
      content: <AdditionalPurchases />, // your existing AdditionalPurchases component
    },
  ];

  return (
    <section className="pt-16 bg-[#F8F9FA]" id="plans">
      <BillingCycleProvider>
      <div className="container">
        {/* Heading */}
        <div className="mx-auto flex flex-col gap-4 items-center">
          <h2 className="text-center font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            Choose the Best{" "}
            <span className="web-hosting-text-gradient">Web Hosting</span> plan!
          </h2>
          <h3 className="text-center text-[#424B57] text-sm sm:text-lg max-w-[700px]">
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence.
          </h3>
        </div>

        

        {/* Tabs + Content */}
        <PlanTabs
         showTabs={false}
          tabs={tabs}
           className="mt-4"
           headerElement={
             <div className="flex gap-4 items-center">
              <p className="flex gap-2 items-center">
                <span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.8382 6.51795C11.1341 6.22119 11.1341 5.74004 10.8382 5.44327C10.5423 5.14651 10.0625 5.14651 9.76649 5.44327L7.47109 7.74518L6.45669 6.72784C6.16077 6.43106 5.68098 6.43105 5.38505 6.7278C5.08911 7.02455 5.08909 7.50571 5.38501 7.80248L6.93244 9.3544L6.93524 9.35723C7.23117 9.654 7.71096 9.654 8.00688 9.35723L10.8382 6.51795Z" fill="#9D9EA4" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.00313 4.4006C0.957265 3.57273 1.41895 2.80035 2.16866 2.45073L7.01856 0.188965C7.54876 -0.0582929 8.15976 -0.0631121 8.69377 0.175751L13.8024 2.46086C14.5681 2.80335 15.0434 3.58445 14.9969 4.42395L14.991 4.52938C14.7631 8.64456 12.9301 12.7809 9.22471 14.5639C8.6685 14.8316 8.18618 15 7.85317 15C7.51519 15 7.03626 14.8265 6.48985 14.5519C2.94198 12.7689 1.24391 8.74698 1.02378 4.77339L1.00313 4.4006ZM13.4837 4.33964L13.4778 4.44508C13.267 8.2506 11.5897 11.7402 8.56908 13.1937C8.32818 13.3096 8.13375 13.389 7.98661 13.437C7.92403 13.4574 7.88085 13.4685 7.85483 13.4744C7.83022 13.4685 7.7902 13.4578 7.73294 13.4384C7.5912 13.3906 7.40293 13.3108 7.16886 13.1932C4.29874 11.7507 2.74115 8.37464 2.53698 4.68909L2.51633 4.3163C2.50486 4.10933 2.62028 3.91624 2.80771 3.82883L7.65761 1.56707C7.79016 1.50525 7.94291 1.50405 8.07642 1.56377L13.1851 3.84887C13.3765 3.9345 13.4953 4.12977 13.4837 4.33964Z" fill="#9D9EA4" />
                  </svg>
                </span>
                <span>
                  30-day money-back guarantee
                </span>
              </p>
              <p className="flex gap-2 items-center">
                <span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M2.25 6C2.25 2.82436 4.82436 0.25 8 0.25C11.1756 0.25 13.75 2.82436 13.75 6C13.75 6.0479 13.7455 6.09474 13.7369 6.14015C14.4768 6.43355 15 7.15568 15 8V10C15 10.8393 14.483 11.5579 13.75 11.8546V12C13.75 13.7949 12.2949 15.25 10.5 15.25H9.5C9.08579 15.25 8.75 14.9142 8.75 14.5C8.75 14.0857 9.08579 13.75 9.5 13.75H10.5C11.4665 13.75 12.25 12.9665 12.25 12V11.8546C11.517 11.5579 11 10.8393 11 10V8C11 7.15568 11.5232 6.43355 12.2631 6.14015C12.2545 6.09474 12.25 6.0479 12.25 6C12.25 3.65279 10.3472 1.75 8 1.75C5.65279 1.75 3.75 3.65279 3.75 6V6.14538C4.48296 6.44207 5 7.16066 5 8V10C5 11.1045 4.10457 12 3 12C1.89543 12 1 11.1045 1 10V8C1 7.16066 1.51704 6.44207 2.25 6.14538V6ZM3.5 10V8C3.5 7.72386 3.27614 7.5 3 7.5C2.72386 7.5 2.5 7.72386 2.5 8V10C2.5 10.2761 2.72386 10.5 3 10.5C3.27614 10.5 3.5 10.2761 3.5 10ZM13.5 8V10C13.5 10.2761 13.2761 10.5 13 10.5C12.7239 10.5 12.5 10.2761 12.5 10V8C12.5 7.72386 12.7239 7.5 13 7.5C13.2761 7.5 13.5 7.72386 13.5 8Z" fill="#9D9EA4" />
                  </svg>
                </span>
                <span>
                  24/7 support
                </span>
              </p>
              <p className="flex gap-2 items-center">
                <span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.75016 2C8.75016 1.58579 9.08595 1.25 9.50016 1.25H12.5557C12.9699 1.25 13.3057 1.58579 13.3057 2C13.3057 2.41421 12.9699 2.75 12.5557 2.75H11.7471C12.0238 3.00171 12.3374 3.29786 12.6925 3.64647C15.1398 6.04929 15.1398 9.95082 12.6925 12.3536C11.8277 13.2027 10.7722 13.7508 9.66324 13.9979C9.25894 14.0879 8.85817 13.8332 8.76811 13.4289C8.67804 13.0246 8.93278 12.6238 9.33708 12.5338C10.1828 12.3453 10.9843 11.9286 11.6416 11.2833C13.49 9.46841 13.49 6.5317 11.6416 4.71681C11.0562 4.14204 10.6004 3.72757 10.2502 3.42963V5.00003C10.2502 5.41424 9.91437 5.75003 9.50016 5.75003C9.08595 5.75003 8.75016 5.41424 8.75016 5.00003V2Z" fill="#9D9EA4" />
                    <path d="M7.23249 2.57146C7.32256 2.97576 7.06782 3.37653 6.66352 3.46659C5.81776 3.655 5.01625 4.07176 4.35902 4.71705C2.51054 6.53193 2.51054 9.46865 4.35902 11.2836C4.94443 11.8584 5.40023 12.2728 5.75044 12.5708V11.0005C5.75044 10.5863 6.08622 10.2505 6.50044 10.2505C6.91465 10.2505 7.25044 10.5863 7.25044 11.0005V14.0004C7.25044 14.4146 6.91465 14.7504 6.50044 14.7504H3.44488C3.03067 14.7504 2.69488 14.4146 2.69488 14.0004C2.69488 13.5862 3.03067 13.2504 3.44488 13.2504H4.25352C3.97677 12.9987 3.6632 12.7025 3.30813 12.3539C0.860833 9.95106 0.860834 6.04952 3.30813 3.64671C4.1729 2.79765 5.22843 2.24952 6.33736 2.00248C6.74166 1.91241 7.14243 2.16715 7.23249 2.57146Z" fill="#9D9EA4" />
                  </svg>
                </span>
                <span>
                  Cancel anytime
                </span>
              </p>
            </div>
           }
            />
      </div>
      </BillingCycleProvider>
    </section>
  );
}

export default HostingPlans;