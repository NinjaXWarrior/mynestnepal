import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "International VPS",
  topDescription:
    "Get all these features with our International VPS hosting plans.",
  features: [
    {
      title: "Swift Server",
      description:
        "Lightspeed server that delivers blazing-fast performance with seamless connectivity for users.",
      image: "/images/nepal-vps/settings.svg",
    },
    {
      title: "IPv4 Address",
      description:
        "VPS hosting offers a dedicated IPV4 address, crucial for hosting and making your website accessible online.",
      image: "/images/nepal-vps/backups.svg",
    },
    {
      title: "Root Access",
      description:
        "VPS hosting grants server control, letting you manage and customize your hosting environment efficiently.",
      image: "/images/nepal-vps/tools.svg",
    },
    {
      title: "NvMe SSD",
      description:
        "VPS hosting can employ NVMe SSD storage, providing faster data access and enhanced performance than HDDs.",
      image: "/images/nepal-vps/traffic.svg",
    },
    {
      title: "vCores",
      description:
        "Allocate virtual CPU cores (vCores) with VPS hosting for efficient application performance and resource handling.",
      image: "/images/nepal-vps/bandwidth.svg",
    },
    {
      title: "Resources",
      description:
        "VPS hosting allocates exclusive resources like RAM, CPU, and storage to your virtual server.",
      image: "/images/nepal-vps/migrations.svg",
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
