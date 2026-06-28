"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";


// Feature arrays – only the "feature" string is kept.
// (Dividers and background highlights are not needed by the reusable component.)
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
  { feature: "<b>99.9%</b> Uptime Guarantee" },
  { feature: "<b>2GB LVE RAM</b>" },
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
  { feature: "<b>99.9%</b> Uptime Guarantee" },
  { feature: "<b>2GB LVE RAM</b>" },
  { feature: "<b>SSH Access</b>" },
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
  { feature: "<b>99.9%</b> Uptime Guarantee" },
  { feature: "<b>2GB LVE RAM</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
  { feature: "<b>Anycast Nameservers</b>" },
  { feature: "<b>SSH Access</b>" },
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
  { feature: "<b>99.9%</b> Uptime Guarantee" },
  { feature: "<b>4GB LVE RAM</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
  { feature: "<b>Anycast Nameservers</b>" },
  { feature: "<b>SSH Access</b>" },
  { feature: "<b>1 Free Google Workspace Account</b>" },
];

// Build the plans array (names/mottos tailored for Python hosting)
const plans = [
  {
    slug: "cloud-thikka",
    name: "Python Basic",
    motto: "Kickstart Your Business with the Power of Python.",
    features: cloudThikka.map((item) => item.feature),
  },
  {
    slug: "cloud-ramro",
    name: "Python Standard",
    motto: "Elevate Your Business with Scalable Python Solutions.",
    features: cloudRamro.map((item) => item.feature),
  },
  {
    slug: "cloud-babaal",
    name: "Python Advanced",
    motto: "Maximize Efficiency with High-Performance Python Development.",
    features: cloudBabaal.map((item) => item.feature),
  },
  {
    slug: "cloud-mazzako",
    name: "Python Ultimate",
    motto: "Unleash Unlimited Potential with Cutting-Edge Python Capabilities.",
    features: cloudMazzako.map((item) => item.feature),
  },
];

// Custom buy‑link generator (matches original URLs)
const getBuyLink = (slug, billingCycle, { refFrom }) => {
  const base = "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting";
  const promo =
    refFrom && refFrom !== "none" ? `&promocode=${refFrom.toUpperCase()}` : "";
  return `${base}/${slug}&billingcycle=${billingCycle}${promo}`;
};

export default function HostingPlans() {
  return (
    <ReusablePricing
      title="Choose Your Python Hosting Plan"
      subtitle="Choose a plan that suits your project. Start small and scale up resources as your Python apps grow."
      titleHighlight="Python Hosting"
      plans={plans}
      featuresTitle="All plans billed monthly"
      currencyLabel="All Price in NPR"
      disclaimer=""
      activeOffer="nestnew81"
      refFrom="none"
      defaultBillingCycle="triennially"
      featuredPlanSlug="cloud-babaal"
      getBuyLink={getBuyLink}
      containerClassName={"bg-[#F8F9FA] xl:py-12"}
    />
  );
}