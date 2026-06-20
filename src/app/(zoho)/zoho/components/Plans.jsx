"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useBillingCycle } from "@/context/BillingCycleContext";
import whmcsData from "../../../../../data/whmcs.json";

import { dmsansfont } from "@/components/font/dmsans";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Check } from "lucide-react";
import { PlanGrid } from "@/components/pricing/plangrid";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

// ---------- Feature arrays (same as original, unchanged) ----------
const mailLite5 = [
  { feature: "<b>5 GB</b> Mail Storage per user" },
  { feature: "<b>Email</b> Routing" },
  { feature: "<b>Email and Folder</b> Sharing" },
  { feature: "<b>Streams</b> - Collaboration Tool" },
  { feature: "<b>Offline</b> Access" },
  { feature: "<b>Email</b> Recall" },
  { feature: "<b>eWidget</b> and Developer Space" },
  { feature: "<b>Tasks, Notes</b> and Bookmarks" },
  { feature: "<b>Huge Attachments</b> up to 250 MB" },
  { feature: "<b>Exchange</b> ActiveSync" },
  { feature: "<b>Mobile Apps</b> for iOS and Android" },
  { feature: "<b>Shared</b> Calendars" },
  { feature: "<b>Group</b> Calendars" },
  { feature: "<b>Appointment</b> Scheduling" },
  { feature: "<b>Calendar</b> Sync" },
  { feature: "<b>Calendar</b> on Mobile" },
  { feature: "<b>Resource</b> Booking" },
];

const mailLite10 = [
  { feature: "<b>10 GB</b> Mail Storage per user" },
  { feature: "<b>Email</b> Routing" },
  { feature: "<b>Email and Folder</b> Sharing" },
  { feature: "<b>Streams</b> - Collaboration Tool" },
  { feature: "<b>Offline</b> Access" },
  { feature: "<b>Email</b> Recall" },
  { feature: "<b>eWidget</b> and Developer Space" },
  { feature: "<b>Tasks, Notes</b> and Bookmarks" },
  { feature: "<b>Huge Attachments</b> up to 250 MB" },
  { feature: "<b>Exchange</b> ActiveSync" },
  { feature: "<b>Mobile Apps</b> for iOS and Android" },
  { feature: "<b>Shared</b> Calendars" },
  { feature: "<b>Group</b> Calendars" },
  { feature: "<b>Appointment</b> Scheduling" },
  { feature: "<b>Calendar</b> Sync" },
  { feature: "<b>Calendar</b> on Mobile" },
  { feature: "<b>Resource</b> Booking" },

];

// ---------- Custom JSX for Workplace Standard & Professional ----------
const workplaceStandardChildren = (
  <div >
    <div className="mt-4 space-y-4">
      {/* Zoho Mail */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zmic.png" width={18} height={18} alt="Mail" />
          Zoho Mail
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">30 GB Mail&nbsp;</span>storage per user</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Multi-domain hosting&nbsp;</span>& email routing</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">500 MB attachments,&nbsp;</span>email & folder sharing</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Streams collaboration&nbsp;</span>& offline access</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">IMAP/POP,&nbsp;</span>Exchange ActiveSync, mobile apps</p>
          </li>
        </ul>
      </div>

      {/* Zoho WorkDrive */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zwsic.avif" width={18} height={18} alt="WorkDrive" />
          Zoho WorkDrive
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">10 GB&nbsp;</span>file upload, team folders, secure sharing</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Encryption&nbsp;</span>, admin dashboard, desktop & mobile access</p>
          </li>
        </ul>
      </div>

      {/* Zoho Office Suite */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zosic.png" width={18} height={18} alt="Office Suite" />
          Zoho Office Suite
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Writer, Sheet&nbsp;</span>& Show with unlimited files</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Up to 50&nbsp;</span>collaborators per document</p>
          </li>
        </ul>
      </div>

      {/* Zoho Cliq */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zcic.avif" width={18} height={18} alt="Cliq" />
          Zoho Cliq
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Unlimited messages,&nbsp;</span>100GB storage, 100 users per channel</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Screen sharing,&nbsp;</span>SSO, reports, remote work tools</p>
          </li>
        </ul>
      </div>

      {/* Zoho Meeting */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zmtic.png" width={18} height={18} alt="Meeting" />
          Zoho Meeting
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Video calls (10 participants),&nbsp;</span>screen sharing, cloud storage</p>
          </li>
        </ul>
      </div>

      {/* Zoho Vault */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zvic.png" width={18} height={18} alt="Vault" />
          Zoho Vault
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Secure password storage,&nbsp;</span>sharing & passwordless login</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const workplaceProfessionalChildren = (
  <div >
    <div className="mt-4 space-y-4">
      {/* Mail section (Professional) */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zmic.png" width={18} height={18} alt="Mail" />
          Zoho Mail
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">100 GB Mail&nbsp;</span>storage per user</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">1 GB attachments,&nbsp;</span>email & folder sharing</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Retention&nbsp;</span>& eDiscovery, with whitelabeling and S/MIME</p>
          </li>
        </ul>
      </div>

      {/* Zoho Meeting (Professional) */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zmtic.png" width={18} height={18} alt="Meeting" />
          Zoho Meeting
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Video calls (100 participants),&nbsp;</span>screen sharing, cloud storage</p>
          </li>
        </ul>
      </div>

      {/* Zoho Connect */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zcic.png" width={18} height={18} alt="Connect" />
          Zoho Connect
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Unlimited groups,&nbsp;</span>forums, and task management</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Custom apps &nbsp;</span>external user access</p>
          </li>
        </ul>
      </div>

      {/* Zoho Cliq (Professional) */}
      <div>
        {/* <h3 className="font-semibold flex items-center justify-start gap-2">
          <Image src="/images/optimized/zoho/zcic.avif" width={18} height={18} alt="Cliq" />
          Zoho Cliq
        </h3> */}
        <ul className="space-y-3 ">
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Unlimited messages,&nbsp;</span>100GB storage, 20,000 users per channel</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Rebranding, custom roles,&nbsp;</span>team security policies</p>
          </li>
          <li className="flex items-center gap-1">
            <Check size={18} color="#00A871" strokeWidth={2} />
            <p className="text-sm"><span className="font-semibold">Guest chat,&nbsp;</span>bulk team import, IP restrictions</p>
          </li>
        </ul>
      </div>

      {/* <div className="min-h-[1px] w-full bg-gray-200"></div>
      <div className="font-bold bg-[#BBFFAA] w-fit px-2 py-0.5 text-[14px]">
        + Everything in Standard
      </div> */}
    </div>
  </div>
);

// ---------- Helper to build plan objects with dynamic prices ----------
const buildPlans = (
  prices,
  billingCycle,
  refFrom,
  activeOffer
) => {
  const planConfigs = [
    {
      slug: "mail-lite-5",
      title: "Mail Lite - 5 GB",
      motto: "Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective.",
      features: mailLite5,
    },
    {
      slug: "mail-lite-10",
      title: "Mail Lite - 10 GB",
      motto: "Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster.",
      features: mailLite10,
    },
    {
      slug: "zoho-workplace-standard",
      title: "Workplace Standard",
      motto: "Get the right set of tools for your growing online business for increased productivity & performance.",
      featured: true,
      children: workplaceStandardChildren,
    },
    {
      slug: "zoho-workplace-professional",
      title: "Workplace Pro",
      motto: "Use intelligent, cloud-based apps to collaborate and manage your team for boosted productivity.",
      children: workplaceProfessionalChildren,
    },
  ];

  return planConfigs.map((config) => {
    const price = prices[config.slug]?.[billingCycle ] ?? 0;
    const isOffer = refFrom === activeOffer;

    const savings =
      billingCycle === "monthly"
        ? isOffer ? "10% off" : "No off"
        : billingCycle === "annually"
        ? isOffer ? "60% off" : "50% off"
        : isOffer ? "80% off" : "70% off";

    const buyLink = `https://myaccount.nestwebhost.com/store/zoho-mail/${config.slug}?billingcycle=${billingCycle}${
      refFrom ? `&promocode=${refFrom.toUpperCase()}` : ""
    }`;

    return {
      ...config,
      price,
      billingCycle,
      buyLink,
      savings,
      offer: isOffer ? "active" : "inactive" ,
    };
  });
};

// ---------- The main Plans component ----------
function Plans() {
  const { billingCycle } = useBillingCycle();
  const refFrom = "none";
  const activeOffer = "nestnew81";

  const [priceMap, setPriceMap] = useState({
    "mail-lite-5": { monthly: 0, annually: 0, triennially: 0 },
    "mail-lite-10": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-workplace-standard": { monthly: 0, annually: 0, triennially: 0 },
    "zoho-workplace-professional": { monthly: 0, annually: 0, triennially: 0 },
  });

  useEffect(() => {
    const data = whmcsData.products.product;
    setPriceMap((prev) => {
      const updated = { ...prev };
      data.forEach((item) => {
        if (item.slug in updated) {
          updated[item.slug] = {
            monthly: item.pricing.NPR.monthly,
            annually: item.pricing.NPR.annually,
            triennially: item.pricing.NPR.triennially,
          };
        }
      });
      return updated;
    });
  }, []);

  const mainPlans = useMemo(
    () => buildPlans(priceMap, billingCycle, refFrom, activeOffer),
    [priceMap, billingCycle]
  );

  const tabs = [
    {
      label: "Email & Collaboration Suite",
      content: <PlanGrid plans={mainPlans} />,
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases />,
    },
  ];

  return (
    <section className="my-16 container mx-auto" id="plans">
      <div className="text-center max-w-5xl mx-auto">
        <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl mb-2">
          Choose the Best{" "}
          <span className="text-[#DC2022]">Zoho Workplace</span> with Nest Nepal
        </h2>
        <p className="text-[#424B57] text-sm sm:text-base md:text-lg">
          Run your business with scalable corporate email and secure collaborative tools.
        </p>
      </div>

      <PlanTabs tabs={tabs} className="mt-4" />
    </section>
  );
}

export default Plans;