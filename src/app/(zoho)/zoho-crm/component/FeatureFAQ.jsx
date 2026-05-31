import AccordionSection from "@/components/reusables/ReusableFAQ";

const tabsData = [
  {
    label: "Featured solutions",
    accordion: [
      {
        title: "Cloud Productivity Suite",
        content:
          "Access Word, Excel, PowerPoint, Outlook, and more from anywhere with cloud-powered Microsoft 365 apps for seamless productivity across devices.",
        image: "/revamp/zoho/zoho-crm-hero.webp",
      },
      {
        title: "Collaboration & Communication",
        content:
          "Enhance teamwork with Teams, SharePoint, and OneDrive integration for real-time collaboration, file sharing, and communication.",
        image: "/revamp/zoho/screens.webp",
      },
      {
        title: "Advanced Security & Compliance",
        content:
          "Protect sensitive business data with Office 365 enterprise security tools, compliance features, and identity management across your environment.",
        image: "/revamp/zoho/server.webp",
      },
      {
        title: "AI & Automation Tools",
        content:
          "Leverage Microsoft 365 AI features like Editor, Designer, and Power Automate to streamline workflows and improve productivity.",
        image: "/revamp/zoho/ai.webp",
      },
    ],
  },
];

export default function FeatureFAQ() {
  return (
    <AccordionSection
      badge="solutions"
      title="Find solutions for putting your ideas into action"
      tabsData={tabsData}
      background={{
        type: "image",
        src: "/revamp/zoho/pinkgradient.png",
        overlay: null,
      }}
      activeBarColor="#4f8cff"
      className="my-10"
    />
  );
}
