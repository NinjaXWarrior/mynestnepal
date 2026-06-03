import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoho Benefits",
    accordion: [
      {
        title: "Better CRM Management",
        content:
          "Manage customers, sales paths, and business opportunities from one centralized platform while improving customer relationships, lead tracking, and overall sales performance. ",
        image: "/images/optimized/zoho/zohoimg1.png",
      },
      {
        title: "Secure Cloud Platform",
        content:
          "Protect sensitive business information with enterprise-grade cloud security, advanced access controls, data encryption, and compliance-focused infrastructure designed for modern businesses. ",
        image: "/images/optimized/zoho/zohoimg2.png",
      },
      {
        title: "Smart Insights",
        content:
          "Access real-time reports, performance dashboards, and useful analytics that help your team make faster decisions and identify new growth opportunities.",
        image: "/images/optimized/zoho/zohoimg3.png",
      },
      {
        title: "Easy Automation",
        content:
          "Automate repetitive business tasks such as follow-ups, workflows, approvals, and notifications to reduce manual effort and improve overall operational efficiency. ",
        image: "/images/optimized/zoho/zohoimg4.png",
      },
    ],
  },
];

export default function ZohoBenefits() {
  return (
    <AccordionSection
      badge="Zoho Benefits"
      title="Why Choose Zoho for Your Business? "
      description="Explore the practical advantages of using Zoho with Nest Nepal, from everyday productivity to long-term scalability and support."
      tabsData={tabsData}
      activeBarColor="#FFAA00"
      textColor="text-[#1F2937]"
      badgeClassName="zoho-badge-gradient !text-black"
      className="mb-10"

    />
  )
}
