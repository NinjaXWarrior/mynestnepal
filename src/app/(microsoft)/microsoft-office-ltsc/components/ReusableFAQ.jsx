import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Lorem Ipsum",
   accordion: [
      {
        title: "True Offline Access",
        content:
          "Run your apps fully offline with zero internet dependencies or forced cloud updates after product activation.",
        image: "/revamp/microsoft-ltsc/resuablefaq.webp",
      },
      {
        title: "No Monthly Subscriptions",
        content:
          "Eliminate recurring software fees through a one-time perpetual license that remains active on your device.",
        image: "/revamp/microsoft-ltsc/resuablefaq.webp",
      },
      {
        title: "Predictable Operations",
        content:
          "Maintain complete workspace consistency with a fixed feature set that never changes or disrupts your staff.",
        image: "/revamp/microsoft-ltsc/resuablefaq.webp",
      },
      {
        title: "Complete Data Sovereignty",
        content:
          "Save your sensitive files and business databases locally on your office computers for absolute data privacy.",
        image: "/revamp/microsoft-ltsc/resuablefaq.webp",
      },
    ],
  },
];

export default function FeatureAccordian() {
  return (
    <AccordionSection
      badge="Secure Workflow "
      title="Why Businesses Choose Office LTSC?"
      description=""
      tabsData={tabsData}
      activeBarColor="#FFBC3E"
      className="my-14 rounded-[30px] "
      textColor="text-black!"
      imageBg={"bg-gray-100"}
      badgeClassName="bg-gradient-to-r from-[#0078D4]/20 to-[#BD75FD]/20"
    />
  );
}
