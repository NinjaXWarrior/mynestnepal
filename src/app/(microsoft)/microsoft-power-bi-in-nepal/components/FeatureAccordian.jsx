import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Lorem Ipsum",
    accordion: [
      {
        title: "Data Modernization",
        content:
          "Convert raw data spreadsheets into secure cloud databases to streamline operations and find key business trends.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Visual Dashboards",
        content:
          "Transform complex business numbers into interactive, easy-to-read charts that highlight performance metrics.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Real-Time Insights",
        content:
          "View live operational metrics as they happen to make faster decisions and react instantly to company changes.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Self-Service Analytics",
        content:
          "Help non-technical team members build and share their own visual charts without needing help from IT staff.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
    ],
  },
];

export default function FeatureAccordian() {
  return (
    <AccordionSection
      badge="Business Intelligence Solutions"
      title="Turn Your Data into Actionable Insights"
      description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
      tabsData={tabsData}
      activeBarColor="#FFBC3E"
      className="my-10 rounded-[30px] "
      textColor="text-black!"
      imageBg={"bg-gray-100"}
      badgeClassName="bg-gradient-to-r from-[#FFAF0F45] to-[#FF760545]"
    />
  );
}
