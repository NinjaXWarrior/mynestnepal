import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Zoom plans",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "HD Video and Audio",
      description:
        "Experience crystal-clear video and audio for seamless communication.",
      image: "/images/web-hosting/settings.svg",
    },
    {
      title: "Screen Sharing",
      description:
        "Share your screen effortlessly for presentations or collaboration.",
      image: "/images/web-hosting/backups.svg",
    },
    {
      title: "Meeting Recording",
      description:
        "Record and save meetings for future reference or sharing.",
      image: "/images/web-hosting/tools.svg",
    },
    {
      title: "FVirtual Backgrounds",
      description:
        "Customize your meeting environment with virtual backgrounds.",
      image: "/images/web-hosting/traffic.svg",
    },
    {
      title: "Chat and File Sharing",
      description:
        "Engage through chat and share files instantly during meetings.",
      image: "/images/web-hosting/bandwidth.svg",
    },
    {
      title: "End-to-End Encryption",
      description:
        "Ensure your meetings are private and secure with advanced encryption.",
      image: "/images/web-hosting/migrations.svg",
    },
  ],
};

const Page = () => {
  return (
    <div>
      <BenefitsReusable
        title={hostingData.topTitle}
        subtitle={hostingData.topDescription}
        features={hostingData.features}
      />
    </div>
  );
};

export default Page;
