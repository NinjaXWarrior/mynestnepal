import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Zoom FAQ",
    accordion: [
      {
        title: "How does Nest Nepal help provide Zoom Services?",
        content:
          "Nest Nepal provides Zoom setup, integration, and support services, ensuring smooth, high-quality virtual meetings and webinars.",
        image: "/temp/tempp.png",
      },
      {
        title: "Why should I choose Nest Nepal's Zoom services?",
        content:
          "You should choose Nest Nepal as we offer hassle-free installation, custom Zoom solutions tailored for your business, and 24/7 technical support. We also ensure safe and private meetings.",
        image: "/temp/tempp.png",
      },
      {
        title: "What types of Zoom services does Nest Nepal provide?",
        content:
          "Nest Nepal provides Zoom meetings and webinars, Zoom cloud recording, Zoom API and integration services, and Zoom training and support for growing teams.",
        image: "/temp/tempp.png",
      },
      {
        title: "Can Zoom be integrated with my existing business tools?",
        content:
          "Zoom integrates with Google Workspace, Microsoft 365, Zoho, Slack, and other business tools, helping your team collaborate without changing how they already work.",
        image: "/temp/tempp.png",
      },
     
    ]
  },
];

export default function FeatureFAQ() {
  return (
    <AccordionSection
      badge="Solutions"
      title="Find solutions for putting your ideas into action"
      description="Find quick answers about Zoom setup, integrations, support, and pricing for your team in Nepal."
      tabsData={tabsData}
      background={{
        type: "gradient",
        value:
          "linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 95.13%, #00031D 277.14%), #F4FAFD",
      }}
      activeBarColor="#FFFFFF"
      className="my-10 rounded-[30px] "
      textColor="text-white!"
    />
  );
}
