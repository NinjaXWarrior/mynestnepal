import Plan from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Azure",
  topDescription: "Get all these features with our Azure plans.",
  features: [
    {
      title: "Azure Virtual Machines",
      description:
        "Deploy scalable virtual machines in seconds for any workload.",
      image: "/images/cloud-hosting/azure/settings.svg",
    },
    {
      title: "Azure SQL Database",
      description: "Build and manage secure, intelligent databases with ease.",
      image: "/images/cloud-hosting/azure/backups.svg",
    },
    {
      title: "Azure Active Directory",
      description:
        "Control access and enhance security with identity management.",
      image: "/images/cloud-hosting/azure/tools.svg",
    },
    {
      title: "Azure Storage",
      description: "Store data reliably with high availability and redundancy.",
      image: "/images/cloud-hosting/azure/traffic.svg",
    },
    {
      title: "Azure App Services",
      description: "Build and host web apps with enterprise-grade performance.",
      image: "/images/cloud-hosting/azure/bandwidth.svg",
    },
    {
      title: "Azure Monitor",
      description:
        "Get real-time insights and analytics for better decision-making.",
      image: "/images/cloud-hosting/azure/migrations.svg",
    },
  ],
};

const Benefits = () => {
  return (
    <div>
      <Plan
        title={hostingData.topTitle}
        subtitle={hostingData.topDescription}
        features={hostingData.features}
      />
    </div>
  );
};

export default Benefits;
