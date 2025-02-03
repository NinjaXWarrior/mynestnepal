import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Cloud Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "Easy Upgrade Option",
      description:
        "Nest Nepal's easy upgrade option offers seamless, user-friendly enhancements for a better living experience. ",
      image: "/images/cloud-hosting/settings.svg",
    },
    {
      title: "24/7 network security",
      description:
        "Nest Nepal ensures 24/7 network security for robust protection and uninterrupted connectivity in your home.",
      image: "/images/cloud-hosting/backups.svg",
    },
    {
      title: "Lightspeed network server",
      description:
        "Lightspeed Network Server delivers blazing-fast performance, with seamless connectivity for users.",
      image: "/images/cloud-hosting/tools.svg",
    },
    {
      title: "Free SSL certificate",
      description:
        "Enjoy a secure online experience with Nest Nepal's free SSL certificate for encrypted, trustworthy connections.",
      image: "/images/cloud-hosting/traffic.svg",
    },
    {
      title: "Daily automated backups",
      description:
        "Nest Nepal's daily automated backups guarantee data security, providing peace of mind for seamless recovery.",
      image: "/images/cloud-hosting/bandwidth.svg",
    },
    {
      title: "Installation of 150+ apps",
      description:
        "Nest Nepal simplifies with a 1-click install, offering over 150 free apps for instant functionality",
      image: "/images/cloud-hosting/migrations.svg",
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
