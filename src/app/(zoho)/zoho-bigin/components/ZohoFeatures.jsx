"use client";
import AccordionSection from "@/components/reusables/ReusableFAQ";
import LightRays from "@/components/reusables/LightRays";

const TempData = [
  {
    "label": "Featured solutions",
    "accordion": [
      {
        "title": "Cloud Productivity Suite",
        "content": "Access Word, Excel, PowerPoint, Outlook, and more from anywhere with cloud-powered Microsoft 365 apps for seamless productivity across devices.",
        "image": "/revamp/microsoft/research.avif"
      },
      {
        "title": "Collaboration & Communication",
        "content": "Enhance teamwork with Teams, SharePoint, and OneDrive integration for real-time collaboration, file sharing, and communication.",
        "image": "/revamp/microsoft/protect.avif"
      },
      {
        "title": "Advanced Security & Compliance",
        "content": " Protect sensitive business data with Office 365 enterprise security tools, compliance features, and identity management across your environment.",
        "image": "/revamp/microsoft/plans.avif"
      },
      {
        "title": "AI & Automation Tools",
        "content": "Leverage Microsoft 365 AI features like Editor, Designer, and Power Automate to streamline workflows and improve productivity.",
        "image": "/revamp/microsoft/planit.avif"
      }
    ]
  }
];

const ZohoFeatures = ({
  tabsData = TempData,
  title = "Here's a list of features that Bigin offers for your business:",
  badge = "Solutions",
  customBg = true,
  activeBarColor = "#ffffff",
  textColor = "text-white!",
}) => {
  // Custom background component with LightRays
  const customBackground = customBg ? (
    <div className="absolute zoho-hero-gradient inset-0 z-10 pointer-events-none">
      <LightRays
        raysOrigin="top-center"
        raysColor="#169C5D"
        raysSpeed={1}
        lightSpread={0.4}
        rayLength={4}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0}
        distortion={0.1}
        className="custom-rays"
        pulsating={false}
        fadeDistance={0.6}
        saturation={1}
      />
    </div>
  ) : null;

  return (
    <AccordionSection
      badge={badge}
      title={title}
      tabsData={tabsData}
      background={customBg ? { type: "custom", element: customBackground } : undefined}
      activeBarColor={activeBarColor}
      textColor={textColor}
      className="mb-10"
      imageBg={"bg-[#107B56]/40"}
      badgeClassName="bg-white/15"
    />
  );
};

export default ZohoFeatures;
