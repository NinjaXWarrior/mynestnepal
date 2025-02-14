import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Zoho CRM",
  topDescription: "Get all these features with our Zoho CRM plans.",
  features: [
    {
      title: "Customizable Dashboards",
      description:
        "Track key metrics with personalized and easy-to-read dashboards. ",
      image: "/images/zohocrm/settings.svg",
    },
    {
      title: "Automation Tools",
      description:
        "Streamline tasks and increase efficiency with automated workflows.",
      image: "/images/zohocrm/backups.svg",
    },
    {
      title: "Omni-Channel Communication",
      description: "Engage customers across email, social media, and more.",
      image: "/images/zohocrm/tools.svg",
    },
    {
      title: "Advanced Analytics",
      description:
        "Gain insights with detailed reports and performance metrics.",
      image: "/images/zohocrm/traffic.svg",
    },
    {
      title: "Lead Management",
      description:
        "Track, nurture, and convert leads into long-term customers.",
      image: "/images/zohocrm/bandwidth.svg",
    },
    {
      title: "Collaboration Tools",
      description:
        "Collaborate seamlessly with your team on customer accounts.",
      image: "/images/zohocrm/migrations.svg",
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
