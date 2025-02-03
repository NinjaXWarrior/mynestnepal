import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "eCommerce Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "Scalable Storage & Bandwidth",
      description:
        "Easily handle traffic spikes and grow your business without downtime or performance issues. ",
      image: "/images/ecom/settings.svg",
    },
    {
      title: "24/7 Customer Support",
      description:
        "Round-the-clock customer support to address any technical issues or concerns promptly.",
      image: "/images/ecom/backups.svg",
    },
    {
      title: "Fast Loading speeds",
      description:
        "Optimized server performance for quick page load times, enhancing user experience and boosting SEO rankings.",
      image: "/images/ecom/tools.svg",
    },
    {
      title: "Advanced Security",
      description:
        "Security measures including SSL certificates, firewalls, and backups to protect sensitive customer data.",
      image: "/images/ecom/traffic.svg",
    },
    {
      title: "Daily Automated backups",
      description:
        "Nest Nepal's daily automated backups guarantee data security, providing peace of mind for seamless recovery.",
      image: "/images/ecom/bandwidth.svg",
    },
    {
      title: "99.9% Uptime Guaranteed",
      description:
        "Reliable hosting infrastructure with a high uptime guarantee to ensure your store is always accessible.",
      image: "/images/ecom/migrations.svg",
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
