import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoho Benefits",
    accordion: [
      {
        title: "Better CRM Management",
        content:
          "Manage customers, sales paths, and business opportunities from one centralized platform while improving customer relationships, lead tracking, and overall sales performance. ",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Secure Cloud Platform",
        content:
          "Protect sensitive business information with enterprise-grade cloud security, advanced access controls, data encryption, and compliance-focused infrastructure designed for modern businesses. ",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Smart Insights",
        content:
          "Access real-time reports, performance dashboards, and useful analytics that help your team make faster decisions and identify new growth opportunities.",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Easy Automation",
        content:
          "Automate repetitive business tasks such as follow-ups, workflows, approvals, and notifications to reduce manual effort and improve overall operational efficiency. ",
        image: "/revamp/zoho/dashboard.png",
      },
    ],
  },
];

export default function ZohoBenefits() {
  return (
    <div className="min-h-[45vh]">
    <AccordionSection
      badge="Business Benefits"
      title="Why Choose Zoho for Your Business? "
      description="Explore the practical advantages of using Zoho with Nest Nepal, from everyday productivity to long-term scalability and support."
      tabsData={tabsData}
      activeBarColor="#FFAA00"
      textColor="text-[#1F2937]"
      badgeClassName="bg-[linear-gradient(90deg,rgba(255,175,15,0.27)_0%,rgba(255,118,5,0.27)_100%)] !text-black"
      className="mb-10"
      imageBg={"bg-transparent!"}
    />
    </div>
  );
}
