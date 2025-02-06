import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Reseller Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "Automatic software updates",
      description:
        "Keep your website secured with Automatic Updates ",
      image: "/images/reseller-hosting/settings.svg",
    },
    {
      title: "Automatic Backups",
      description:
        "Your data is automatically backed up for easy recovery",
      image: "/images/reseller-hosting/backups.svg",
    },
    {
      title: "Built-in SEO Tools",
      description:
        "Boost your sites rankings with built-in SEO tools.",
      image: "/images/reseller-hosting/tools.svg",
    },
    {
      title: "Scalability and traffic handiling",
      description:
        "Scale effortlessly to handle increased traffic and support business growth",
      image: "/images/reseller-hosting/traffic.svg",
    },
    {
      title: "Unlimited Bandwidth",
      description:
        "Enjoy unlimited bandwidth for seamless performance",
      image: "/images/reseller-hosting/bandwidth.svg",
    },
    {
      title: "Easy migration",
      description:
        "Migrate your site quickly with minimal downtime",
      image: "/images/reseller-hosting/migrations.svg",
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
