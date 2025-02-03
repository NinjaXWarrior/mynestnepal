import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "WordPress Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "1 Click Wordpress Installation",
      description:
        "WordPress hosting features a user-friendly one-click installation for easy setup.",
      image: "/images/wordpress/settings.svg",
    },
    {
      title: "Easy Upgrade Option",
      description:
        "WordPress upgrades for an improved and user-friendly experience.",
      image: "/images/wordpress/backups.svg",
    },
    {
      title: "Scalability & Traffic Handling",
      description:
        "WordPress hosting provides scalability for growing traffic and increased resource needs.",
      image: "/images/wordpress/tools.svg",
    },
    {
      title: "Performance Optimization",
      description:
        "Wordpress hosting opotimize server configuration & employ coaching techniques.",
      image: "/images/wordpress/traffic.svg",
    },
    {
      title: "Enhanced Site Security",
      description:
        "Wordpress hosting prioritizes security measured tailored to Wordpress websites",
      image: "/images/wordpress/bandwidth.svg",
    },
    {
      title: "WordPress Specific Support",
      description:
        "Wordpress hosting provide specialized support from experts familiar with the platform.",
      image: "/images/wordpress/migrations.svg",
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
