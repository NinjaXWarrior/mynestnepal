"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";


// Feature arrays – only the "feature" string is kept.
// Dividers are ignored; we only pass the actual feature descriptions.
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

// Build the plans array
const plans = [
  {
    slug: "cloud-thikka",
    name: "Node Basic",
    motto: "Kickstart Your Business with the Power of Node.",
    features: cloudThikka.map((item) => item.feature),
  },
  {
    slug: "cloud-ramro",
    name: "Node Standard",
    motto: "Elevate Your Business with Scalable Node Solutions.",
    features: cloudRamro.map((item) => item.feature),
  },
  {
    slug: "cloud-babaal",
    name: "Node Advanced",
    motto: "Maximize Efficiency with High-Performance Node Development.",
    features: cloudBabaal.map((item) => item.feature),
  },
  {
    slug: "cloud-mazzako",
    name: "Node Ultimate",
    motto: "Unleash Unlimited Potential with Cutting-Edge Node Capabilities.",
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
      title="Choose Your Node.js Hosting Plan"
      titleHighlight="Node.js Hosting"
      subtitle="Pick a plan that suits your project. Start small and scale resources as your applications improve."
      plans={plans}
      featuresTitle="All plans billed monthly"
      currencyLabel="All Price in NPR"
      disclaimer=""
      activeOffer="nestnew81"
      refFrom="none"
      defaultBillingCycle="triennially"
      featuredPlanSlug="cloud-babaal"
      getBuyLink={getBuyLink}
    />
  );
}