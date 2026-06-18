import AccordionSection from "@/components/reusables/ReusableFAQ";


export default function FeatureAccordian() {
  const tabsData = [
    {
      "label": "Business Solutions",
      "accordion": [
        {
          "title": "Research with Ease",
          "content": "Find information faster, summarize content instantly, and gain AI-powered insights across documents, emails, and business data.",
          "image": "/revamp/microsoft/research.avif"
        },
        {
          "title": "Plan with Precision",
          "content": "Organize projects, manage schedules, and make informed decisions with smart calendar and management tools.",
          "image": "/revamp/microsoft/protect.avif"
        },
        {
          "title": "Create with Confidence",
          "content": "Build professional documents, presentations, spreadsheets, and reports using powerful Microsoft 365 applications.",
          "image": "/revamp/microsoft/plans.avif"
        },
        {
          "title": "Protect with Assurance",
          "content": "Keep business data secure with advanced security, compliance controls, and enterprise-grade protection.",
          "image": "/revamp/microsoft/planit.avif"

        }
      ]
    }
  ]

  return (
    <AccordionSection
      badge="Business Intelligence Solutions"
      title="Maximize Efficiency with Advanced Professional Tools"
      description=""
      tabsData={tabsData}
      activeBarColor="#BD75FD"
      className="rounded-[30px] "
      textColor="text-black!"
      imageBg={"bg-gray-100"}
      badgeClassName="bg-gradient-to-r from-[#0078D4]/30 to-[#BD75FD]/30"
    />
  );
}
