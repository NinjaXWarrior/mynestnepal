"use client";
import AccordionSection from "@/components/reusables/ReusableFAQ";
import LightRays from "@/components/reusables/LightRays";

const TempData = [
  {
    "label": "Featured solutions",
    "accordion": [
      {
        "title": "Multiple Visual Pipelines",
        "content": "Track separate sales, onboarding, and service processes. Move deals through custom visual stages to keep your customer journey organized in one place.",
        "image": "/revamp/microsoft/research.avif"
      },
      {
        "title": "Built-In Telephony",
        "content": "Make and receive business calls directly from your dashboard. Keep detailed call logs, record conversations, and add notes before closing local deals.",
        "image": "/revamp/microsoft/protect.avif"
      },
      {
        "title": "Customizable Dashboard",
        "content": "Build custom fields and modules to match your terminology. Structure unique sales processes and track real-time business metrics to organize your workflows.",
        "image": "/revamp/microsoft/plans.avif"
      },
      {
        "title": "WhatsApp Business Sync",
        "content": "Connect your custom WhatsApp Business numbers to send automated message alerts, route client chats to sales reps, and share documents from your phone.",
        "image": "/revamp/microsoft/planit.avif"
      }
    ]
  }
];

const ZohoFeatures = ({
  tabsData = TempData,
  title = "Core Capabilities of Zoho Bigin",
  badge = "Zoho Bigin Potentials",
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
