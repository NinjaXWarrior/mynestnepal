import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Microsoft Windows",
  topDescription: "Get all these features with our Visual studio plans.",
  features: [
    {
      title: "Powerful Performance",
      description:
        "Fast and reliable system optimized for multitasking. ",
      image: "/images/mswindow/settings.svg",
    },
    {
      title: "Advanced Security",
      description:
        "Built-in antivirus, firewall, and ransomware protection.",
      image: "/images/mswindow/backups.svg",
    },
    {
      title: "Seamless Updates",
      description:
        "Automatic updates for new features and security.",
      image: "/images/mswindow/tools.svg",
    },
    {
      title: "Enhanced Compatibility",
      description:
        "Supports a wide range of apps and devices.",
      image: "/images/mswindow/traffic.svg",
    },
    {
      title: "User-Friendly Interface",
      description:
        "Intuitive design with easily customizable settings.",
      image: "/images/mswindow/bandwidth.svg",
    },
    {
      title: "Multi-Device Support",
      description:
        "Works seamlessly on PCs, laptops, and tablets.",
      image: "/images/mswindow/migrations.svg",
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
