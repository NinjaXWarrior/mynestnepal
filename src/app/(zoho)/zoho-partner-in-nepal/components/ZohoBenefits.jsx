import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoho Benefits",
    accordion: [
      {
        title: "Streamline everyday operations",
        content:
          "Zoho brings CRM, email, collaboration, finance, and support tools into one connected ecosystem, reducing tool sprawl and helping your team work faster with fewer handoffs.",
        image: "/images/optimized/zoho/zohoimg1.png",
      },
      {
        title: "Improve team collaboration",
        content:
          "With shared data across Zoho apps, your sales, marketing, and operations teams can collaborate in real time, keep context in one place, and make decisions without switching between disconnected platforms.",
        image: "/images/optimized/zoho/zohoimg2.png",
      },
      {
        title: "Scale with flexible workflows",
        content:
          "Zoho adapts to your business as it grows. You can start small, automate common workflows, and expand into more apps and advanced processes without reworking your entire system.",
        image: "/images/optimized/zoho/zohoimg3.png",
      },
      {
        title: "Get local support in Nepal",
        content:
          "Nest Nepal helps you choose, set up, and manage the right Zoho tools for your business, with guidance tailored to local requirements, billing needs, and implementation goals.",
        image: "/images/optimized/zoho/zohoimg4.png",
      },
    ],
  },
];

export default function ZohoBenefits() {
  return (
    <AccordionSection
      badge="Zoho Benefits"
      title="Why Zoho works well for growing businesses"
      description="Explore the practical advantages of using Zoho with Nest Nepal, from everyday productivity to long-term scalability and support."
      tabsData={tabsData}
      activeBarColor="#FFAA00"
      textColor="text-[#1F2937]"
      badgeClassName="zoho-badge-gradient !text-black"
      className="my-10"

    />
  )
}
