import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Featured solutions",
    accordion: [
      {
        title: "Automated Lead Routing",
        content:
          "the right sales reps using round-robin rules to ensure instant client follow-up.",
        image: "/revamp/zoho/zoho-crm-hero.webp",
      },
      {
        title: "Enforced Process Blueprints",
        content:
          "Map out your exact sales process step-by-step so your reps can never skip a crucial deal stage, miss a client update, or submit quotes without the required manager approvals.",
        image: "/revamp/zoho/screens.webp",
      },
      {
        title: "Instant Quote Generation",
        content:
          "Create professional business quotes and sales invoices in seconds. Zia pulls deal details directly from your pipeline to populate custom templates without any manual typing.",
        image: "/revamp/zoho/server.webp",
      },
      {
        title: "Real-Time Performance Analytics",
        content:
          "Monitor active deals, track individual rep performance, and view sales forecasts instantly using visual dashboards designed to help you make faster, data-driven decisions.",
        image: "/revamp/zoho/ai.webp",
      },
    ],
  },
];

export default function FeatureFAQ() {
  return (
    <AccordionSection
      badge="Sales Force Automation"
      title="Optimize Your Sales Pipeline with Advanced SFA Tools"
      tabsData={tabsData}
      background={{
        type: "image",
        src: "/revamp/zoho/pinkgradient.png",
        overlay: null,
      }}
      activeBarColor="#4f8cff"
      className="my-10"
    />
  );
}
