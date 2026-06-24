"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";


// Feature arrays – only the "feature" string is kept.
// Dividers and background highlights are not passed to the reusable component,
// so we extract all feature strings into a flat list.
const wordpressBasic = [
  { feature: "<b>Basic</b> Performance" },
  { feature: "<b>Single</b> Website" },
  { feature: "<b>Unlimited</b> Bandwidth & Storage" },
  { feature: "<b>Weekly Backups</b>" },
  { feature: "<b>3</b> E-mail Accounts" },
  { feature: "<b>DA</b> Control Panel" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime" },
  { feature: "<b>Single</b> Data Center" },
  { feature: "<b>Wordpress</b> Cache Optimization" },
  { feature: "<b>Litespeed</b> Enabled Servers" },
  { feature: "<b>2GB LVE RAM</b>" },
  { feature: "<b>File Limit: 1,00,000</b>" },
  { feature: "<b>Free</b> SSL Certificate" },
];

const wordpressRegular = [
  { feature: "<b>Standard</b> Performance" },
  { feature: "<b>3</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth & Storage" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>5</b> E-mail Accounts" },
  { feature: "<b>DA</b> Control Panel" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime" },
  { feature: "<b>Single</b> Data Center" },
  { feature: "<b>Wordpress</b> Cache Optimization" },
  { feature: "<b>Litespeed</b> Enabled Servers + LSCache" },
  { feature: "<b>4GB LVE RAM</b>" },
  { feature: "<b>File Limit: 2,50,000</b>" },
  { feature: "<b>Free</b> SSL Certificate" },
];

const wordpressIdeal = [
  { feature: "<b>Standard</b> Performance" },
  { feature: "<b>Unlimited</b> Website" },
  { feature: "<b>Unlimited</b> Bandwidth & Storage" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>10</b> E-mail Accounts" },
  { feature: "<b>DA</b> Control Panel" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime" },
  { feature: "<b>Multiple</b> Data Centers" },
  { feature: "<b>Wordpress</b> Cache Optimization" },
  { feature: "<b>Litespeed</b> Enabled Servers + LSCache" },
  { feature: "<b>6GB LVE RAM</b>" },
  { feature: "<b>File Limit: 5,00,000</b>" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

const wordpressUltimate = [
  { feature: "<b>Boosted</b> Performance" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth & Storage" },
  { feature: "<b>Daily Backups</b>" },
  { feature: "<b>Unlimited</b> E-mail Accounts" },
  { feature: "<b>DA</b> Control Panel" },
  { feature: "<b>Managed WordPress</b>" },
  { feature: "<b>Multiple PHP Versions</b>" },
  { feature: "<b>Free</b> Website Migration" },
  { feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime" },
  { feature: "<b>Multiple</b> Data Centers" },
  { feature: "<b>Wordpress</b> Cache Optimization" },
  { feature: "<b>Litespeed</b> Enabled Servers + LSCache" },
  { feature: "<b>8GB LVE RAM</b>" },
  { feature: "<b>File Limit: Unlimited</b>" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

// Build the plans array from the feature arrays
const plans = [
  {
    slug: "wordpress-basic",
    name: "WordPress Basic",
    motto: "For a Seamless Start and Reliable Performance of Small Business Websites.",
    features: wordpressBasic.map((item) => item.feature),
  },
  {
    slug: "wordpress-regular",
    name: "WordPress Regular",
    motto: "For Growing Websites That Need Stability, Security, and container Speed.",
    features: wordpressRegular.map((item) => item.feature),
  },
  {
    slug: "wordpress-ideal",
    name: "WordPress Ideal",
    motto: "For High-Performance Websites Requiring Speed, Security, and Scalability.",
    features: wordpressIdeal.map((item) => item.feature),
  },
  {
    slug: "wordpress-ultimate",
    name: "WordPress Ultimate",
    motto: "For the Optimal Performance of eCommerce Sites with High Loads.",
    features: wordpressUltimate.map((item) => item.feature),
  },
];

// Custom buy‑link generator for WordPress plans (no promo / refFrom used)
const getBuyLink = (slug, billingCycle) => {
  return `https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/${slug}&billingcycle=${billingCycle}`;
};

export default function HostingPlans() {
  return (
    <ReusablePricing
      title="Choose the Perfect <Wordpress Hosting> Plan"
      subtitle="Get fast, secure, and optimized WordPress hosting, perfect for blogs, business websites, and growing eCommerce sites."
      plans={plans}
      featuresTitle="All plans billed monthly"
      currencyLabel="All Price in NPR"
      disclaimer=""
      activeOffer="none"
      refFrom="none"
      defaultBillingCycle="triennially"
      featuredPlanSlug="wordpress-ideal"
      getBuyLink={getBuyLink}
      containerClassName={"bg-[#F8F9FA] xl:py-16"}
    />
  );
}