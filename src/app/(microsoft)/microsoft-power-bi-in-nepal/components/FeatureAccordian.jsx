import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Lorem Ipsum",
    accordion: [
      {
        title: "Lorem ipsum dolor sit amet",
        content:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: "/temp/tempp.png",
      },
      {
        title: "Dolor sit amet consectetur",
        content:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image: "/temp/tempp.png",
      },
      {
        title: "Adipiscing elit sed do",
        content:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        image: "/temp/tempp.png",
      },
      {
        title: "Excepteur sint occaecat",
        content:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        image: "/temp/tempp.png",
      },
    ],
  },
];

export default function FeatureAccordian() {
  return (
    <AccordionSection
      badge="Solutions"
      title="Find solutions for putting your ideas into action"
      description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
      tabsData={tabsData}
      activeBarColor="#FFFFFF"
      className="my-10 rounded-[30px] "
      textColor="text-black!"
    />
  );
}
