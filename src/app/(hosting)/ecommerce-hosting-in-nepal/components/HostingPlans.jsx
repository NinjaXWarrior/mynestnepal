"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";

const PLANS = [
  {
    slug: "ecommerce-basic",
    name: "eCommerce Basic",
    motto: "For New Online Stores Seeking Stability and Reliability.",
    features: [
      "<b>1</b> Website",
      "<b>10GB</b> NVMe SSD Storage",
      "<b>Unlimited</b> Bandwidth",
      "<b>Daily</b> Backups",
      "<b>Free</b> SSL Certificate",
      "<b>cPanel</b> + 1-Click Installer",
      "<b>Managed</b> WordPress",
      "<b>Multiple</b> PHP Versions",
      "<b>PHP, NodeJS &amp; Python</b> Support",
      "<b>Free</b> Website Migration",
      "<b>24/7</b> Support",
      "<b>2GB</b> Dedicated LVE RAM",
    ],
  },
  {
    slug: "ecommerce-starter",
    name: "eCommerce Starter",
    motto: "For Growing Businesses That Need Performance and Security.",
    features: [
      "<b>3</b> Websites",
      "<b>Unlimited</b> NVMe SSD Storage",
      "<b>Unlimited</b> Bandwidth",
      "<b>Daily</b> Backups",
      "<b>Free</b> SSL Certificate",
      "<b>cPanel</b> + 1-Click Installer",
      "<b>Managed</b> WordPress",
      "<b>Multiple</b> PHP Versions",
      "<b>PHP, NodeJS &amp; Python</b> Support",
      "<b>Free</b> Website Migration",
      "<b>24/7</b> Support",
      "<b>2GB</b> Dedicated LVE RAM",
      "<b>Free .COM/.NET/.ORG</b> Domain",
    ],
  },
  {
    slug: "ecommerce-extreme",
    name: "eCommerce Extreme",
    motto: "For High-Traffic Stores Requiring Speed and Scalability.",
    features: [
      "<b>Unlimited</b> Websites",
      "<b>Unlimited</b> NVMe SSD Storage",
      "<b>Unlimited</b> Bandwidth",
      "<b>Daily</b> Backups",
      "<b>Free</b> SSL Certificate",
      "<b>cPanel</b> + 1-Click Installer",
      "<b>Managed</b> WordPress",
      "<b>Multiple</b> PHP Versions",
      "<b>PHP, NodeJS &amp; Python</b> Support",
      "<b>Free</b> Website Migration",
      "<b>24/7</b> Support",
      "<b>4GB</b> Dedicated LVE RAM",
      "<b>Free .COM/.NET/.ORG</b> Domain",
      "<b>1 Free Google Workspace</b> Account",
      "<b>Merchant API</b> Consultation",
    ],
  },
  {
    slug: "vps-4c-8g-eu-in",
    name: "VPS 4C/8G",
    motto: "For Enterprise-Level eCommerce with Maximum Power and Control.",
    features: [
      "<b>4</b> vCPU Cores",
      "<b>8GB</b> RAM",
      "<b>Full Root</b> Access",
      "<b>Global</b> Data Center",
      "<b>NVMe</b> SSD Storage",
      "<b>IPv4 &amp; IPv6</b> Support",
      "<b>99.9%</b> Uptime Guarantee",
      "<b>DDoS</b> Protection",
      "<b>High Speed</b> Connectivity",
      "<b>Free</b> Website Migration",
      "<b>24/7</b> Support",
    ],
  },
];

const getBuyLink = (slug, billingCycle) => {
  const base =
    slug === "vps-4c-8g-eu-in"
      ? "https://myaccount.nestwebhost.com/store/vps-eu-region-intel"
      : "https://myaccount.nestwebhost.com/store/ecommerce-hosting";
  return `${base}/${slug}?billingcycle=${billingCycle}`;
};

function HostingPlans() {
  return (
    <ReusablePricing
      title="Choose the Ideal eCommerce Hosting Plan for Your Store"
      subtitle="Launch and extend your online store with high-performance eCommerce hosting in Nepal."
      titleHighlight="eCommerce Hosting"
      plans={PLANS}
      featuredPlanSlug="ecommerce-extreme"
      defaultBillingCycle="annually"
      getBuyLink={getBuyLink}
        containerClassName={"bg-[#F8F9FA] xl:py-16"}
    />
  );
}

export default HostingPlans;
