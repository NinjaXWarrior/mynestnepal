import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Visual Studio",
  topDescription: "Get all these features with our Visual studio plans.",
  features: [
    {
      title: "Customizable Workspaces",
      description:
        "Tailor your workspace to suit your development needs. border. ",
      image: "/images/cloud-hosting/visualstudio/settings.svg",
    },
    {
      title: "Intelligent Code Completion",
      description:
        "Speed up coding with smart code suggestions.",
      image: "/images/cloud-hosting/visualstudio/backups.svg",
    },
    {
      title: "Version Control Integration",
      description:
        "Easily manage and track project versions.",
      image: "/images/cloud-hosting/visualstudio/tools.svg",
    },
    {
      title: " Advanced Debugging Tools",
      description:
        "Find and fix bugs faster with advanced debugging.",
      image: "/images/cloud-hosting/visualstudio/traffic.svg",
    },
    {
      title: "Cross-Platform Development",
      description:
        "Build apps for multiple platforms seamlessly..",
      image: "/images/cloud-hosting/visualstudio/bandwidth.svg",
    },
    {
      title: "Team Collaboration Features",
      description:
        "Work efficiently with your team using integrated tools.",
      image: "/images/cloud-hosting/visualstudio/migrations.svg",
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
