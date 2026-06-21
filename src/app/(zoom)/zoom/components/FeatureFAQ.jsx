import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoom FAQ",
    accordion: [
      {
        title: " Virtual Events & Webinar Management",
        content:
          "Host engaging webinars, virtual conferences, and online events with audience registration, interactive engagement tools, cloud recordings, and detailed analytics. ",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "Digital Training & Learning",
        content:
          "Deliver onboarding programs, employee training, and virtual workshops through interactive video sessions, breakout rooms, and cloud-based recordings.",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "Centralized Team Collaboration ",
        content:
          "Bring teams together with integrated messaging, video meetings, and file sharing that improve communication and collaboration across departments.",
        image: "/revamp/zoom/faq-image.png",
      },
      {
        title: "Hybrid Work & Communication Tools",
        content:
          "Support remote, in-office, and hybrid teams with secure communication tools that keep employees connected and productive from anywhere.",
        image: "/revamp/zoom/faq-image.png",
      },

    ]
  },
];

export default function FeatureFAQ() {
  return (
    <div className="bg-linear-to-b py-4  from-[#F8F9FA] to-transparent ">

      <AccordionSection
        badge="Designed for Modern Communication "
        title=" Zoom Solutions for Modern Businesses"
        description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
        tabsData={tabsData}
        background={{
          type: "gradient",
          value:
            "linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 95.13%, #00031D 277.14%), #F4FAFD",
        }}
        activeBarColor="#FFFFFF"
        className="my-0 rounded-[30px] "
        textColor="text-white!"
      />

    </div>
  );
}
