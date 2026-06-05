import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoom FAQ",
    accordion: [
      {
        title: " Virtual Events & Webinar Management",
        content:
          "Host engaging webinars, virtual conferences, and online events with audience registration, interactive engagement tools, cloud recordings, and detailed analytics. ",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Digital Training & Learning",
        content:
          "Deliver onboarding programs, employee training, and virtual workshops through interactive video sessions, breakout rooms, and cloud-based recordings.",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Centralized Team Collaboration ",
        content:
          "Bring teams together with integrated messaging, video meetings, and file sharing that improve communication and collaboration across departments.",
        image: "/revamp/zoho/dashboard.png",
      },
      {
        title: "Hybrid Work & Communication Tools",
        content:
          "Support remote, in-office, and hybrid teams with secure communication tools that keep employees connected and productive from anywhere.",
        image: "/revamp/zoho/dashboard.png",
      },
     
    ]
  },
];

export default function FeatureFAQ() {
  return (
    <section className="relative">

        <div className="ltsx-box1 absolute top-1/2 left-0 -translate-x-[30%]"></div>

    <AccordionSection
      badge="Designed for Modern Communication "
      title=" Zoom Solutions for Your Business"
      description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
      tabsData={tabsData}
      badgeClassName="bg-linear-to-r from-[#0078D41F] to-[#BD75FD1F]"
      activeBarColor="#0078D4"
      className="my-10 rounded-[30px] "
      />
      </section>
  );
}
