"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import ZohoPlanGrid from "@/components/pricing/ZohoPlanGrid";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

const WORKPLACE_SAVINGS = {
  monthly: "No Savings",
  annually: "50% off",
  triennially: "70% off",
};

// ── Feature lists ────────────────────────────────────────────────────────────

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

// ── Custom children for Workplace plans (rich multi-section layout) ───────────

function FeatureItem({ children }) {
  return (
    <li className="flex items-center gap-1">
      <Check size={18} color="#00A871" strokeWidth={2} className="shrink-0" />
      <p className="text-sm">{children}</p>
    </li>
  );
}

const workplaceStandardChildren = (
  <div className="mt-4 space-y-4">
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">30 GB Mail&nbsp;</span>storage per user</FeatureItem>
      <FeatureItem><span className="font-semibold">Multi-domain hosting&nbsp;</span>& email routing</FeatureItem>
      <FeatureItem><span className="font-semibold">500 MB attachments,&nbsp;</span>email & folder sharing</FeatureItem>
      <FeatureItem><span className="font-semibold">Streams collaboration&nbsp;</span>& offline access</FeatureItem>
      <FeatureItem><span className="font-semibold">IMAP/POP,&nbsp;</span>Exchange ActiveSync, mobile apps</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">10 GB&nbsp;</span>file upload, team folders, secure sharing</FeatureItem>
      <FeatureItem><span className="font-semibold">Encryption,&nbsp;</span>admin dashboard, desktop & mobile access</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Writer, Sheet&nbsp;</span>& Show with unlimited files</FeatureItem>
      <FeatureItem><span className="font-semibold">Up to 50&nbsp;</span>collaborators per document</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Unlimited messages,&nbsp;</span>100GB storage, 100 users per channel</FeatureItem>
      <FeatureItem><span className="font-semibold">Screen sharing,&nbsp;</span>SSO, reports, remote work tools</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Video calls (10 participants),&nbsp;</span>screen sharing, cloud storage</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Secure password storage,&nbsp;</span>sharing & passwordless login</FeatureItem>
    </ul>
  </div>
);

const workplaceProfessionalChildren = (
  <div className="mt-4 space-y-4">
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">100 GB Mail&nbsp;</span>storage per user</FeatureItem>
      <FeatureItem><span className="font-semibold">1 GB attachments,&nbsp;</span>email & folder sharing</FeatureItem>
      <FeatureItem><span className="font-semibold">Retention&nbsp;</span>& eDiscovery, with whitelabeling and S/MIME</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Video calls (100 participants),&nbsp;</span>screen sharing, cloud storage</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Unlimited groups,&nbsp;</span>forums, and task management</FeatureItem>
      <FeatureItem><span className="font-semibold">Custom apps&nbsp;</span>& external user access</FeatureItem>
    </ul>
    <ul className="space-y-3">
      <FeatureItem><span className="font-semibold">Unlimited messages,&nbsp;</span>100GB storage, 20,000 users per channel</FeatureItem>
      <FeatureItem><span className="font-semibold">Rebranding, custom roles,&nbsp;</span>team security policies</FeatureItem>
      <FeatureItem><span className="font-semibold">Guest chat,&nbsp;</span>bulk team import, IP restrictions</FeatureItem>
    </ul>
  </div>
);

// ── Plan definitions ─────────────────────────────────────────────────────────

const PLANS = [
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

// ── Component ────────────────────────────────────────────────────────────────

export default function Plans() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = useMemo(() => [
    {
      label: "Email & Collaboration Suite",
      content: (
        <ZohoPlanGrid
          plans={PLANS}
          storeSlug="zoho-mail"
          savingsMap={WORKPLACE_SAVINGS}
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
    <section className="my-16 container mx-auto" id="plans">
      <div className="text-center max-w-5xl mx-auto mb-4">
        <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl mb-2">
          Choose the Best{" "}
          <span className="text-[#DC2022]">Zoho Workplace</span> with Nest Nepal
        </h2>
        <p className="text-[#424B57] text-sm sm:text-base md:text-lg">
          Run your business with scalable corporate email and secure collaborative tools.
        </p>
      </div>
      <BillingCycleProvider>
        <PlanTabs
          tabs={tabs}
          activeIndex={activeTab}
          onActiveIndexChange={setActiveTab}
          className="mt-4"
        />
      </BillingCycleProvider>
    </section>
  );
}
