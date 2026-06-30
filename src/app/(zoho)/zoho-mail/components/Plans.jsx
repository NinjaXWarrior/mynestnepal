"use client";

import { useMemo, useState } from "react";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import ZohoPlanGrid from "@/components/pricing/ZohoPlanGrid";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

const MAIL_SAVINGS = {
  monthly: "No Savings",
  annually: "25% Savings",
  triennially: "40% Savings",
};

const PLANS = [
  {
    slug: "zoho-mail-lite",
    title: "Mail Lite - 5 GB",
    motto: "Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective.",
    features: [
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
    ],
  },
  {
    slug: "mail-lite-10-gb",
    title: "Mail Lite - 10 GB",
    motto: "Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster.",
    featured: true,
    features: [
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
    ],
  },
  {
    slug: "zoho-mail-premium",
    title: "Mail Premium - 50 GB",
    motto: "Unlock next-level teamwork with Zoho and collaborate in real-time, automate tasks, and boost productivity - all within the Zoho suite.",
    features: [
      { feature: "<b>Email Hosting</b> for Multiple Domains" },
      { feature: "<b>Domain</b> Aliases" },
      { feature: "<b>Email</b> Routing" },
      { feature: "<b>Email and Folder</b> Sharing" },
      { feature: "<b>Streams</b> - Collaboration Tool" },
      { feature: "<b>Offline</b> Access" },
      { feature: "<b>SecurePass</b> Email" },
      { feature: "<b>Email</b> Recall" },
      { feature: "<b>eWidget</b> and Developer Space" },
      { feature: "<b>Tasks, Notes</b> and Bookmarks" },
      { feature: "<b>IMAP/POP</b> Access in Email Clients" },
      { feature: "<b>Huge Attachments</b> up to 1 GB" },
      { feature: "<b>Exchange</b> ActiveSync" },
      { feature: "<b>Mobile Apps</b> for iOS and Android" },
      { feature: "<b>Shared</b> Calendars" },
      { feature: "<b>Group</b> Calendars" },
      { feature: "<b>Appointment</b> Scheduling" },
    ],
  },
];

export default function Plans() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = useMemo(() => [
    {
      label: "Email & Collaboration Suite",
      content: (
        <ZohoPlanGrid
          plans={PLANS}
          storeSlug="zoho-mail"
          savingsMap={MAIL_SAVINGS}
          className="p-4"
        />
      ),
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases onBack={() => setActiveTab(0)} />,
    },
  ], []);

  return (
    <section className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden" id="plans">
      <BillingCycleProvider>
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2 className="text-center font-bold text-2xl sm:text-4xl md:text-5xl">
              Choose the Best{" "}
              <span className="bg-[#2267ee] text-transparent bg-clip-text">Zoho Mail</span>{" "}
              Plan for Your Business
            </h2>
            <p className="text-center text-[#424B57] text-sm sm:text-base md:text-lg max-w-3xl">
              Select the perfect plan to optimize email management and enhance teamwork.
            </p>
          </div>
          <PlanTabs
            tabs={tabs}
            activeIndex={activeTab}
            onActiveIndexChange={setActiveTab}
            className="mt-4"
          />
        </div>
      </BillingCycleProvider>
    </section>
  );
}
