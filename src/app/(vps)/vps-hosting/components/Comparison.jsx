"use client";

import { useEffect, useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import ComparisonTable from "@/components/reusables/ComparisonTable";
import { dateAfter1Year, months } from "@/utils/date.util";

// ─── Region definitions ───────────────────────────────────────────────────────

const REGIONS = [
    //   { key: "eu-in",     label: "EU / India (Intel)" },
    { key: "eu-us-amd", label: "EU / US (AMD)" },
    { key: "ap-amd", label: "Asia Pacific (AMD)" },
];

// Plans per region — slug, name, link
const REGION_PLANS = {
    "eu-in": [
        { slug: "vps-2c-4g-eu-in", name: "2C / 4G", link: "https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-2c-4g-eu-in?billingcycle=annually" },
        { slug: "vps-4c-8g-eu-in", name: "4C / 8G", link: "https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-4c-8g-eu-in?billingcycle=annually" },
        { slug: "vps-8c-16g-eu-in", name: "8C / 16G", link: "https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-8c-16g-eu-in?billingcycle=annually" },
        { slug: "vps-16c-32g-eu-in", name: "16C / 32G", link: "https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-16c-32g-eu-in?billingcycle=annually" },
    ],
    "eu-us-amd": [
        { slug: "vps-4c-8g-eu-us-amd", name: "4C / 8G", link: "https://myaccount.nestwebhost.com/store/vps-eu-us-amd/vps-4c-8g-eu-us-amd?billingcycle=annually" },
        { slug: "vps-8c-16g-eu-us-amd", name: "8C / 16G", link: "https://myaccount.nestwebhost.com/store/vps-eu-us-amd/vps-8c-16g-eu-us-amd?billingcycle=annually" },
        { slug: "vps-16c-32g-eu-us-amd", name: "16C / 32G", link: "https://myaccount.nestwebhost.com/store/vps-eu-us-amd/vps-16c-32g-eu-us-amd?billingcycle=annually" },
    ],
    "ap-amd": [
        { slug: "vps-4c-8g-ap-amd", name: "4C / 8G", link: "https://myaccount.nestwebhost.com/store/vps-ap-amd/vps-4c-8g-ap-amd?billingcycle=annually" },
        { slug: "vps-8c-16g-ap-amd", name: "8C / 16G", link: "https://myaccount.nestwebhost.com/store/vps-ap-amd/vps-8c-16g-ap-amd?billingcycle=annually" },
        { slug: "vps-16c-32g-ap-amd", name: "16C / 32G", link: "https://myaccount.nestwebhost.com/store/vps-ap-amd/vps-16c-32g-ap-amd?billingcycle=annually" },
    ],
};

// ─── Feature rows (shared across all regions) ────────────────────────────────
// Values indexed by plan position within the region (0-based)
// eu-in has 4 plans; eu-us-amd and ap-amd have 3 plans each.
// We store the max (4 columns) and slice per region.

const FEATURE_ROWS_EU_IN = [
    // label                      2C/4G     4C/8G     8C/16G    16C/32G
    ["vCPU", "2", "4", "8", "16"],
    ["RAM", "4 GB", "8 GB", "16 GB", "32 GB"],
    ["NVMe-SSD Storage", "40 GB", "80 GB", "160 GB", "320 GB"],
    ["Bandwidth", "20 TB", "20 TB", "20 TB", "20 TB"],
    ["Dedicated IP", "1", "1", "1", "1"],
    ["Network Speed", "1 GBPS", "1 GBPS", "1 GBPS", "1 GBPS"],
    ["Full Root Access", true, true, true, true],
    ["Linux OS Support", true, true, true, true],
    ["VPS Management Interface", true, true, true, true],
    ["SSH Access", true, true, true, true],
    ["Free Website Migration", true, true, true, true],
    ["24/7 Support", true, true, true, true],
    ["99.9% Uptime", true, true, true, true],
    ["Snapshot / Backup", false, true, true, true],
    ["DDoS Protection", false, true, true, true],
    ["Priority Support", false, false, true, true],
    ["Dedicated Resources", false, false, true, true],
    ["Custom Firewall Rules", false, false, false, true],
];

const FEATURE_ROWS_AMD = [
    // label                      4C/8G     8C/16G    16C/32G
    ["vCPU", "4", "8", "16"],
    ["RAM", "8 GB", "16 GB", "32 GB"],
    ["NVMe-SSD Storage", "80 GB", "160 GB", "320 GB"],
    ["Bandwidth", "20 TB", "20 TB", "20 TB"],
    ["Dedicated IP", "1", "1", "1"],
    ["Network Speed", "1 GBPS", "1 GBPS", "1 GBPS"],
    ["Full Root Access", true, true, true],
    ["Linux OS Support", true, true, true],
    ["VPS Management Interface", true, true, true],
    ["SSH Access", true, true, true],
    ["Free Website Migration", true, true, true],
    ["24/7 Support", true, true, true],
    ["99.9% Uptime", true, true, true],
    ["Snapshot / Backup", true, true, true],
    ["DDoS Protection", true, true, true],
    ["Priority Support", false, true, true],
    ["Dedicated Resources", false, true, true],
    ["Custom Firewall Rules", false, false, true],
];

const FEATURE_ROWS_BY_REGION = {
    "eu-in": FEATURE_ROWS_EU_IN,
    "eu-us-amd": FEATURE_ROWS_AMD,
    "ap-amd": FEATURE_ROWS_AMD,
};

// ─── All slugs to fetch ───────────────────────────────────────────────────────

const ALL_SLUGS = [
    "vps-2c-4g-eu-in",
    "vps-4c-8g-eu-in",
    "vps-8c-16g-eu-in",
    "vps-16c-32g-eu-in",
    "vps-4c-8g-eu-us-amd",
    "vps-8c-16g-eu-us-amd",
    "vps-16c-32g-eu-us-amd",
    "vps-4c-8g-ap-amd",
    "vps-8c-16g-ap-amd",
    "vps-16c-32g-ap-amd",
];

const BILLING_CYCLE = "annually";
const BILLING_DIVISOR = 12;

const RENEWAL_DATE = (() => {
    const d = dateAfter1Year;
    return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
})();

// ─── Component ────────────────────────────────────────────────────────────────

export default function InternationalVpsComparison() {
    const [selectedRegion, setSelectedRegion] = useState("eu-us-amd");

    // slug → annual price
    const [prices, setPrices] = useState(
        Object.fromEntries(ALL_SLUGS.map((s) => [s, 0]))
    );

    useEffect(() => {
        const data = whmcsData?.products?.product;
        if (!data) return;

        const next = { ...prices };
        data.forEach((item) => {
            if (item.slug in next) {
                next[item.slug] = item.pricing.NPR[BILLING_CYCLE];
            }
        });

        setPrices(next);
    }, []);

    const featureRows = FEATURE_ROWS_BY_REGION[selectedRegion];
    const features = featureRows.map((row) => row[0]);
    const regionPlans = REGION_PLANS[selectedRegion];

    const plans = useMemo(() =>
        regionPlans.map((plan, i) => {
            const rawPrice = prices[plan.slug];
            const perMonth = rawPrice > 0 ? Math.round(rawPrice / BILLING_DIVISOR) : 0;

            return {
                planName: plan.name,
                price: `रू. ${perMonth}`,
                renewalPrice: `रू. ${perMonth}`,
                saveLabel: "Save 50% with 1 Year",
                renewalNoteLine1: rawPrice > 0 ? `You pay Rs. ${parseFloat(`${rawPrice}`)?.toFixed(2)} today.` : "",
                renewalNoteLine2: rawPrice > 0 ? `Renews at same price on ${RENEWAL_DATE}.` : "",
                buttonHref: plan.link,
                buttonLabel: "Get Started",
                features: featureRows.map((row) => row[i + 1]),
            };
        }),
        [prices, selectedRegion]);

    return (
        <div className="max-w-7xl mx-auto w-full">
            <div className="w-full flex items-center justify-center flex-col mb-[2.5rem] md:mb-[4rem] gap-5">
                <h2 className="text-center font-[500] text-[40px] sm:text-[56px] mt-3 text-[#242424] leading-[42px] md:leading-[72px] max-w-[900px]">
                    Detailed comparison plan        </h2>
                <p className="paragraph text-center">
                    No hidden costs. No confusion. Pick a plan that matches your website.
                </p>
            </div>

            {/* Region tabs */}
            <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
                {REGIONS.map((region) => (
                    <button
                        key={region.key}
                        onClick={() => setSelectedRegion(region.key)}
                        className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${selectedRegion === region.key
                            ? "bg-[#007BFF] text-white border-[#007BFF]"
                            : "bg-white text-[#007BFF] border-[#007BFF] hover:bg-blue-50"
                            }`}
                    >
                        {region.label}
                    </button>
                ))}
            </div>

            <ComparisonTable
                features={features}
                plans={plans}
                highlightedCol={0}
                highlightColor="#007BFF"
            />
        </div>
    );
}