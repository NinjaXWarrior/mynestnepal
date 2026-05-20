"use client";

import { useEffect, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import ComparisonTable from "@/components/reusables/ComparisonTable";

const FEATURE_ROWS = [
  // label                  1C/2G    2C/4G    3C/6G    4C/8G
  ["vCPU", "1", "2", "3", "4"],
  ["RAM", "2 GB", "4 GB", "6 GB", "8 GB"],
  ["NVMe-SSD Storage", "20 GB", "40 GB", "60 GB", "80 GB"],
  ["Bandwidth", "20 TB", "20 TB", "20 TB", "20 TB"],
  ["Dedicated IP", true, true, true, true],
  ["1 GBPS Network", true, true, true, true],
  ["Full Root Access", true, true, true, true],
  ["Linux OS", true, true, true, true],
  ["Windows OS (Optional)", true, true, true, true],
  ["24/7 Support", true, true, true, true],
  ["99.9% Uptime", true, true, true, true],
];

const features = FEATURE_ROWS.map((row) => row[0]);

const PLAN_NAMES = ["1C / 2G", "2C / 4G", "3C / 6G", "4C / 8G"];

const PLAN_LINKS = [
  "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-1c-2g?billingcycle=annually",
  "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-2c-4g?billingcycle=annually",
  "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-3c-6g?billingcycle=annually",
  "https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-4c-8g?billingcycle=annually",
];

const SLUG_MAP = {
  "np-1c-2g": 0,
  "np-2c-4g": 1,
  "np-3c-6g": 2,
  "np-4c-8g": 3,
};

const BILLING_DIVISOR = 12;
const BILLING_CYCLE = "annually";

function buildPlans(prices) {
  return PLAN_NAMES.map((planName, i) => ({
    planName,
    price: prices[i] ? `रू. ${Math.round(prices[i] / BILLING_DIVISOR)}` : "रू. 0",
    renewalPrice: prices[i] ? `रू. ${Math.round(prices[i] / BILLING_DIVISOR)}` : "रू. 0",
    buttonHref: PLAN_LINKS[i],
    buttonLabel: "Get Started",
    features: FEATURE_ROWS.map((row) => row[i + 1]),
  }));
}

export default function WindowVpsComparison({ title, content }) {
  const [prices, setPrices] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const data = whmcsData?.products?.product;
    data?.forEach((item) => {
      const idx = SLUG_MAP[item.slug];
      if (idx !== undefined) {
        setPrices((prev) => {
          const next = [...prev];
          next[idx] = item.pricing.NPR[BILLING_CYCLE];
          return next;
        });
      }
    });
  }, []);

  const plans = buildPlans(prices);

  return (
    <div className="container w-full">
      <div className="w-full flex items-center justify-center flex-col mb-[2.5rem] md:mb-[4rem] gap-5">
        <h2
          className={
            "text-center  text-[40px] sm:text-[52px] mt-3 text-[#242424] leading-[42px] md:leading-[72px] "
          }
        >
          {title || "Compare Our Window VPS Plans in Nepal"}        </h2>
        <p className="paragraph text-center">
          {content || "Don’t compromise - choose Nepal’s top Window VPS plans - fast, secure, reliable for your website."}
        </p>
      </div>
      <ComparisonTable
        features={features}
        plans={plans}
        highlightedCol={2}
        highlightColor="#007BFF"
      />
    </div>
  );
}
