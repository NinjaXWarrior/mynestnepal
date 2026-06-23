"use client";

import ReusablePricing from "../pricing/ReusablePricing";

// Feature arrays – only the feature strings are kept (dividers & bg removed)
const cloudThikka = [
  { feature: "<b>1</b> Website" },
  { feature: "<b>5GB</b> nvme-SSD Storage" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Weekly Backups</b>" },
  { feature: "<b>10</b> MySQL Databases" },
  { feature: "<b>Free</b> SSL" },
  { feature: "<b>10</b> E-mail Accounts" },
  { feature: "<b>cPanel + 1 Click Installer</b>" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>PHP, NodeJS & Python</b> Support" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support" },
  { feature: "<b>Single</b> Data Centers" },
  { feature: "<b>99.99%</b> Uptime Guarantee" },
];

const cloudRamro = [
  { feature: "<b>5</b> Website" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>30</b> MySQL Databases" },
  { feature: "<b>Unlimited Free</b> SSL" },
  { feature: "<b>50</b> E-mail Accounts" },
  { feature: "<b>cPanel + 1 Click Installer</b>" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>PHP, NodeJS & Python</b> Support" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support" },
  { feature: "<b>Single</b> Data Centers" },
  { feature: "<b>99.99%</b> Uptime Guarantee" },
];

const cloudBabaal = [
  { feature: "<b>Unlimited</b> Website" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>Unlimited</b> MySQL Databases" },
  { feature: "<b>Unlimited Free</b> SSL" },
  { feature: "<b>Unlimited</b> E-mail Accounts" },
  { feature: "<b>cPanel + 1 Click Installer</b>" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>PHP, NodeJS & Python</b> Support" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support" },
  { feature: "<b>Multiple</b> Data Centers" },
  { feature: "<b>99.99%</b> Uptime Guarantee" },
];

const cloudMazzako = [
  { feature: "<b>Unlimited</b> Website" },
  { feature: "<b>Unlimited</b> nvme-SSD Storage" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>Unlimited</b> MySQL Databases" },
  { feature: "<b>Unlimited Free</b> SSL" },
  { feature: "<b>Unlimited</b> E-mail Accounts" },
  { feature: "<b>cPanel + 1 Click Installer</b>" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>PHP, NodeJS & Python</b> Support" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support" },
  { feature: "<b>Multiple</b> Data Centers" },
  { feature: "<b>99.99%</b> Uptime Guarantee" },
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
      billingCycles={["annually", "triennially"]}
      billingCycleLabels={{
        annually: "Annually",
        triennially: "Tri-Annually",
      }}
      featuredPlanSlug="cloud-babaal"
      getBuyLink={getBuyLink}
    />
  );
}