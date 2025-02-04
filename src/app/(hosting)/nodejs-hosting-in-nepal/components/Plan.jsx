import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "NodeJS Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "Easy Upgrade Option",
      description:
        "Nest Nepal's easy upgrade option offers seamless, user-friendly enhancements for a better living experience. ",
      image: "/images/web-hosting/settings.svg",
    },
    {
      title: "24/7 network security",
      description:
        "Nest Nepal ensures 24/7 network security for robust protection and uninterrupted connectivity in your home.",
      image: "/images/web-hosting/backups.svg",
    },
    {
      title: "Lightspeed network server",
      description:
        "Lightspeed Network Server delivers blazing-fast performance, with seamless connectivity for users.",
      image: "/images/web-hosting/tools.svg",
    },
    {
      title: "Free SSL certificate",
      description:
        "Enjoy a secure online experience with Nest Nepal's free SSL certificate for encrypted, trustworthy connections.",
      image: "/images/web-hosting/traffic.svg",
    },
    {
      title: "Daily automated backups",
      description:
        "Nest Nepal's daily automated backups guarantee data security, providing peace of mind for seamless recovery.",
      image: "/images/web-hosting/bandwidth.svg",
    },
    {
      title: "Installation of 150+ apps",
      description:
        "Nest Nepal simplifies with a 1-click install, offering over 150 free apps for instant functionality",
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
