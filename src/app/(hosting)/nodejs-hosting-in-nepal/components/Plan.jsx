import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "NodeJS Hosting",
  topDescription: "Get all these features with our web hosting plans.",
  features: [
    {
      title: "NVMe Storage",
      description:
        "Nest Nepal  offers lightning-fast NVMe storage that makes sure the data is retrieved quickly and provides high performance for Node.js applications.",
      image: "/images/nodejs/settings.svg",
    },
    {
      title: "Free SSL Certificate",
      description:
        "Secure your website with a free SSL certificate, ensuring encrypted data transmission and user trust.",
      image: "/images/nodejs/backups.svg",
    },
    {
      title: "Free Migration",
      description:
        "Seamlessly transfer your existing website to our platform at no extra cost for a hassle-free transition.",
      image: "/images/nodejs/tools.svg",
    },
    {
      title: "FGit Access",
      description:
        "Manage your  codebase with the features of Git access, easing the process of work collaboration and version control.",
      image: "/images/nodejs/traffic.svg",
    },
    {
      title: "Daily Backups",
      description:
        "Automatic daily backups safeguard your data, providing peace of mind and easy recovery options.",
      image: "/images/nodejs/bandwidth.svg",
    },
    {
      title: "24/7 Expert Support",
      description:
        "Our expert support team is available round-the-clock to assist you with any queries or issues.",
      image: "/images/nodejs/migrations.svg",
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
