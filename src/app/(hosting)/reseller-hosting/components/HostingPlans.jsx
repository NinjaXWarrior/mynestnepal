"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";
import { useSearchParams } from "next/navigation";

// Feature arrays (only the "feature" string is kept)
const rh10 = [
  { feature: "<b>10</b> cPanel Accounts" },
  { feature: "<b>Unlimited</b> GB SSD Space" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Automatic</b> Malware Scans" },
  { feature: "<b>LiteSpeed</b> Web Server" },
  { feature: "<b>Unlimited</b> SSL Certificate" },
  { feature: "<b>Private</b> Nameservers" },
  { feature: "<b>Immunify360</b> Protection" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Unlimited</b> Email Accounts" },
  { feature: "<b>250000</b> Inode Limit" },
  { feature: "<b>Daily</b> Off-Site Backup" },
  { feature: "<b>Free</b> WHM and cPanel" },
  { feature: "<b>Free</b> Unlimited Migrations" },
  { feature: "<b>100%</b> Whitelabeled Hosting" },
  { feature: "<b>CloudLinux OS</b>" },
  { feature: "<b>CageFS Hack Protection</b>" },
  { feature: "<b>Hassle-Free Upgrade</b>" },
];

const rh15 = [
  { feature: "<b>15</b> cPanel Accounts" },
  { feature: "<b>Unlimited</b> GB SSD Space" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Automatic</b> Malware Scans" },
  { feature: "<b>LiteSpeed</b> Web Server" },
  { feature: "<b>Unlimited</b> SSL Certificate" },
  { feature: "<b>Private</b> Nameservers" },
  { feature: "<b>Immunify360</b> Protection" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Unlimited</b> Email Accounts" },
  { feature: "<b>250000</b> Inode Limit" },
  { feature: "<b>Daily</b> Off-Site Backup" },
  { feature: "<b>Free</b> WHM and cPanel" },
  { feature: "<b>Free</b> Unlimited Migrations" },
  { feature: "<b>100%</b> Whitelabeled Hosting" },
  { feature: "<b>CloudLinux OS</b>" },
  { feature: "<b>CageFS Hack Protection</b>" },
  { feature: "<b>Hassle-Free Upgrade</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

const rh30 = [
  { feature: "<b>30</b> cPanel Accounts" },
  { feature: "<b>Unlimited</b> GB SSD Space" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Automatic</b> Malware Scans" },
  { feature: "<b>LiteSpeed</b> Web Server" },
  { feature: "<b>Unlimited</b> SSL Certificate" },
  { feature: "<b>Private</b> Nameservers" },
  { feature: "<b>Immunify360</b> Protection" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Unlimited</b> Email Accounts" },
  { feature: "<b>250000</b> Inode Limit" },
  { feature: "<b>Daily</b> Off-Site Backup" },
  { feature: "<b>Free</b> WHM and cPanel" },
  { feature: "<b>Free</b> Unlimited Migrations" },
  { feature: "<b>100%</b> Whitelabeled Hosting" },
  { feature: "<b>CloudLinux OS</b>" },
  { feature: "<b>CageFS Hack Protection</b>" },
  { feature: "<b>Hassle-Free Upgrade</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

const rh50 = [
  { feature: "<b>50</b> cPanel Accounts" },
  { feature: "<b>Unlimited</b> GB SSD Space" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Automatic</b> Malware Scans" },
  { feature: "<b>LiteSpeed</b> Web Server" },
  { feature: "<b>Unlimited</b> SSL Certificate" },
  { feature: "<b>Private</b> Nameservers" },
  { feature: "<b>Immunify360</b> Protection" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Unlimited</b> Email Accounts" },
  { feature: "<b>250000</b> Inode Limit" },
  { feature: "<b>Daily</b> Off-Site Backup" },
  { feature: "<b>Free</b> WHM and cPanel" },
  { feature: "<b>Free</b> Unlimited Migrations" },
  { feature: "<b>100%</b> Whitelabeled Hosting" },
  { feature: "<b>CloudLinux OS</b>" },
  { feature: "<b>CageFS Hack Protection</b>" },
  { feature: "<b>Hassle-Free Upgrade</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

const rh100 = [
  { feature: "<b>100</b> cPanel Accounts" },
  { feature: "<b>Unlimited</b> GB SSD Space" },
  { feature: "<b>Unlimited</b> Websites" },
  { feature: "<b>Unlimited</b> Bandwidth" },
  { feature: "<b>Automatic</b> Malware Scans" },
  { feature: "<b>LiteSpeed</b> Web Server" },
  { feature: "<b>Unlimited</b> SSL Certificate" },
  { feature: "<b>Private</b> Nameservers" },
  { feature: "<b>Immunify360</b> Protection" },
  { feature: "<b>Free</b> SSL Certificate" },
  { feature: "<b>Unlimited</b> Email Accounts" },
  { feature: "<b>250000</b> Inode Limit" },
  { feature: "<b>Daily</b> Off-Site Backup" },
  { feature: "<b>Free</b> WHM and cPanel" },
  { feature: "<b>Free</b> Unlimited Migrations" },
  { feature: "<b>100%</b> Whitelabeled Hosting" },
  { feature: "<b>CloudLinux OS</b>" },
  { feature: "<b>CageFS Hack Protection</b>" },
  { feature: "<b>Hassle-Free Upgrade</b>" },
  { feature: "<b>Free .COM/.NET/.ORG Domain</b>" },
];

// Build the plans array
const plans = [
  {
    slug: "rh-10",
    name: "Rh-10",
    motto: "Start your reseller journey with starter pack.",
    features: rh10.map((item) => item.feature),
  },
  {
    slug: "rh-15",
    name: "Rh-15",
    motto: "Power up your reselling journey effortlessly.",
    features: rh15.map((item) => item.feature),
  },
  {
    slug: "rh-30",
    name: "Rh-30",
    motto: "Unlock the next level of reseller success.",
    features: rh30.map((item) => item.feature),
  },
  {
    slug: "rh-50",
    name: "Rh-50",
    motto: "Dominate reseller market with unparalled performance.",
    features: rh50.map((item) => item.feature),
  },
  {
    slug: "rh-100",
    name: "Rh-100",
    motto: "Unlimited possibilities for unstoppable reseller growth.",
    features: rh100.map((item) => item.feature),
  },
];

// Custom buy‑link generator for reseller hosting (supports semi‑annual & annual)
const getBuyLink = (slug, billingCycle, { refFrom }) => {
  const base = "https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting";
  const promo = refFrom && refFrom !== "none" ? `&promocode=${refFrom.toUpperCase()}` : "";
  return `${base}/${slug}&billingcycle=${billingCycle}${promo}`;
};

export default function HostingPlans() {
  const searchParams = useSearchParams();
  const refFrom = searchParams.get("offer") || "none";
  const activeOffer = "nestraksha";

  return (
    <ReusablePricing
      title='Choose the Right Reseller Hosting Plan for Your Needs'
      titleHighlight="Reseller Hosting"
      subtitle="Whether you're just starting your business or ready to level up, there is a plan for you."
      plans={plans}
      featuresTitle="All plans billed semi‑annually or annually"
      currencyLabel="All Price in NPR"
      disclaimer="jhbejhdbdhebdhebd"
      activeOffer={activeOffer}
      refFrom={refFrom}
      defaultBillingCycle="annually"
      billingCycles={["semiannually", "annually"]}
      billingCycleLabels={{
        semiannually: "Semi-Annually",
        annually: "Annually",
      }}
      featuredPlanSlug="rh-50"
      getBuyLink={getBuyLink}
      containerClassName={"bg-[#F7F8F9] xl:py-12"}
      
    />
  );
}