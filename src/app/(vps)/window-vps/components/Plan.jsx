import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Nepal Based Windows VPS",
  topDescription: "Get all these features with our Nepal based Windows VPS hosting plans. ",
  features: [
    {
      title: "Fast Swift Server",
      description:
        "Lightning-fast, light speed server performance, provides seamless connectivity for users. ",
      image: "/images/nepal-vps/settings.svg",
    },
    {
      title: "IPv4 Address",
      description:
        "VPS hosting provides a dedicated IPv4 address for website accessibility.",
      image: "/images/nepal-vps/backups.svg",
    },
    {
      title: "Root Access",
      description:
        "VPS hosting offers users full control to customize their server.",
      image: "/images/nepal-vps/tools.svg",
    },
    {
      title: "NvMe SSD",
      description:
        "VPS hosting employs NVMe SSD storage for greater speed .",
      image: "/images/nepal-vps/traffic.svg",
    },
    {
      title: "vCores",
      description:
        "Allocates virtual CPU cores with VPS hosting for efficient application performance.",
      image: "/images/nepal-vps/bandwidth.svg",
    },
    {
      title: "Resources",
      description:
        "In VPS hosting, you get dedicated resources like RAM, CPU, and storage.",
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
