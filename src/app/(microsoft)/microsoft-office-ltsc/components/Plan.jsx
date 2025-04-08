import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Office 2024",
  topDescription: "Enjoy the following features with our LTSC plans.",
  features: [
    {
      title: "One-Time Purchase",
      description:
        "Pay once and use forever without any additional fees or subscriptions in the future.",
      image: "/images/microsoft/settings.svg",
    },
    {
      title: "Offline Functionality",
      description:
        "Perfect for businesses and professionals to use in disconnected and restricted environments far from Clouds.",
      image: "/images/microsoft/backups.svg",
    },
    {
      title: "Long-Term Stability",
      description:
        "Ensures a stable user experience without frequent security updates and bug fixes.",
      image: "/images/microsoft/tools.svg",
    },
    {
      title: "Classic Office Applications",
      description:
        "Consists of all the essential Office Applications, including Word, Excel, and more.",
      image: "/images/microsoft/traffic.svg",
    },
    {
      title: "Enhanced Security",
      description:
        "Ensures protection against cyber threats and vulnerabilities with enterprise-grade security.",
      image: "/images/microsoft/bandwidth.svg",
    },
    {
      title: "For Businesses & Enterprises",
      description:
        "Perfect for organizations that require a predictable, long-term Office solution with minimal disruptions.",
      image: "/images/microsoft/migrations.svg",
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
