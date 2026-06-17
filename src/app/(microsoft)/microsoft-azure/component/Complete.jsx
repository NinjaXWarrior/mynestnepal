"use client";

import AccordionSection from "@/components/reusables/ReusableFAQ";
// Adjust this path to match your JSON data file location
import data from "@/data/microsoft-azure.json";

const Complete = () => {
  const { solutions_section } = data;

  // Map and reconstruct the JSON data dynamically to fit tabsData criteria
  const tabsData = [
    {
      label: solutions_section.badge,
      accordion: solutions_section.items.map((item) => ({
        title: item.title,
        content: item.content,
        image: item.image,
      })),
    },
  ];

  return (
   <div 
   className="py-4 bg-black"
   style={{
    backgroundImage: `url("/revamp/microsoft-azure/final.png")`,
    backgroundPosition: "left",
    backgroundSize: "cover"

   }}
   >
     <AccordionSection
      // wholeBg={{ type: "image", src: "/revamp/microsoft-azure/solutions-bg.png" }}
      badge={solutions_section.badge}
      title={solutions_section.title}
      tabsData={tabsData}
      // background={null}
      background={null}

      activeBarColor="#2A71F2"
      textColor="text-[#303030]"
      badgeClassName="bg-[#0078D436] !text-[#0078D4]"
    />
   </div>
  );
};

export default Complete;