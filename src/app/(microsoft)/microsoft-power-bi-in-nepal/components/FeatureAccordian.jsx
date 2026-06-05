import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Lorem Ipsum",
    accordion: [
      {
        title: "Lorem ipsum dolor sit amet",
        content:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Dolor sit amet consectetur",
        content:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Adipiscing elit sed do",
        content:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
      {
        title: "Excepteur sint occaecat",
        content:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        image: "/revamp/microsoft-powerbi/faq.webp",
      },
    ],
  },
];

export default function FeatureAccordian() {
  return (
    <AccordionSection
      badge="Solutions"
      title="Find solutions for putting your ideas "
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
