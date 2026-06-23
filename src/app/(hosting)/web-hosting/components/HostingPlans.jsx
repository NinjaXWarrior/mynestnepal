"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";


// Feature arrays (kept exactly as provided, only the "feature" string is used)
const cloudThikka = [
  { feature: "<b>1</b> Website", bg: "" },
  { feature: "<b>5GB</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unlimited</b> Bandwidth", bg: "" },
  { feature: "<b>Weekly Backups</b>", bg: "" },
  { feature: "<b>10</b> MySQL Databases", bg: "" },
  { feature: "<b>Free</b> SSL", bg: "" },
  { feature: "<b>10</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel + 1 Click Installer</b>", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>PHP, NodeJS & Python</b> Support", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Single</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>2GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
];

const cloudRamro = [
  { feature: "<b>5</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unlimited</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>30</b> MySQL Databases", bg: "" },
  { feature: "<b>Unlimited Free</b> SSL", bg: "" },
  { feature: "<b>50</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel + 1 Click Installer</b>", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>PHP, NodeJS & Python</b> Support", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Single</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>2GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>SSH Access</b>", bg: "bg-[#BBFFAA]" },
];

const cloudBabaal = [
  { feature: "<b>Unlimited</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unlimited</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>Unlimited</b> MySQL Databases", bg: "" },
  { feature: "<b>Unlimited Free</b> SSL", bg: "" },
  { feature: "<b>Unlimited</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel + 1 Click Installer</b>", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>PHP, NodeJS & Python</b> Support", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Multiple</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>2GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Free .COM/.NET/.ORG Domain</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Anycast Nameservers</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>SSH Access</b>", bg: "bg-[#BBFFAA]" },
];

const cloudMazzako = [
  { feature: "<b>Unlimited</b> Website", bg: "" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage", bg: "" },
  { feature: "<b>Unlimited</b> Bandwidth", bg: "" },
  { feature: "<b>Daily Backups</b>", bg: "" },
  { feature: "<b>Unlimited</b> MySQL Databases", bg: "" },
  { feature: "<b>Unlimited Free</b> SSL", bg: "" },
  { feature: "<b>Unlimited</b> E-mail Accounts", bg: "" },
  { feature: "<b>cPanel + 1 Click Installer</b>", bg: "" },
  { feature: "<b>Managed WordPress</b>", bg: "" },
  { feature: "<b>Multiple PHP Versions</b>", bg: "" },
  { feature: "<b>PHP, NodeJS & Python</b> Support", bg: "" },
  { feature: "<b>Free</b> Website Migration", bg: "" },
  { feature: "<b>24/7</b> Support", bg: "" },
  { feature: "<b>Multiple</b> Data Centers", bg: "" },
  { feature: "<b>99.99%</b> Uptime Guarantee", bg: "" },
  // { divider: true },
  // { feature: "<b>4GB LVE RAM</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Free .COM/.NET/.ORG Domain</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>Anycast Nameservers</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>SSH Access</b>", bg: "bg-[#BBFFAA]" },
  // { feature: "<b>1 Free Google Workspace Account</b>", bg: "bg-[#BBFFAA]" },
];

// Build the plans array from the feature arrays
const plans = [
  {
    slug: "cloud-thikka",
    name: "Cloud Thikka",
    motto: "Empower Your Business with Cloud Thikka",
    features: cloudThikka.map((item) => item.feature),
  },
  {
    slug: "cloud-ramro",
    name: "Cloud Ramro",
    motto: "Transform Your Branding with Cloud Ramro",
    features: cloudRamro.map((item) => item.feature),
  },
  {
    slug: "cloud-babaal",
    name: "Cloud Babaal",
    motto: "Unleash Business Potential with Cloud Babaal",
    features: cloudBabaal.map((item) => item.feature),
  },
  {
    slug: "cloud-mazzako",
    name: "Cloud Mazzako",
    motto: "Elevate Your Website with Cloud Mazzako",
    features: cloudMazzako.map((item) => item.feature),
  },
];

// Custom buy‑link generator (matches your original URLs)
const getBuyLink = (slug, billingCycle, { refFrom }) => {
  const base = "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting";
  const promo =
    refFrom && refFrom !== "none" ? `&promocode=${refFrom.toUpperCase()}` : "";
  return `${base}/${slug}&billingcycle=${billingCycle}${promo}`;
};

export default function Plans() {
  return (
    <ReusablePricing
      title="Choose the Best <Web Hosting> Plan"
      subtitle="Launch and grow with reliable web hosting in Nepal optimized for uptime, security, and seamless performance."
      plans={plans}
      featuresTitle="All plans billed monthly"
      currencyLabel="All Price in NPR"
      disclaimer="Business Starter, Business Standard, and Business Plus plans can be purchased for a maximum of 300 users. There is no minimum or maximum user limit for Enterprise plans. Google Workspace customers may have access to additional features for a limited promotional period."
      activeOffer="nestnew81"
      refFrom="none"
      defaultBillingCycle="triennially"
      featuredPlanSlug="cloud-babaal"
      getBuyLink={getBuyLink}
    />
  );
}