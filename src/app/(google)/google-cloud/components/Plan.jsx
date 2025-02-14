import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Google Cloud",
  topDescription:
    "Get all these features with our Google cloud console services.",
  features: [
    {
      title: "Innovation Hub",
      description:
        "Access cutting-edge technologies and innovations through our exclusive partnership with Google Cloud Console. ",
      image: "/images/gcc/settings.svg",
    },
    {
      title: "Tailored Solutions",
      description:
        "Industry-specific expertise for customized solutions, addressing the unique needs of your business.",
      image: "/images/gcc/backups.svg",
    },
    {
      title: "Data-Driven Decisions",
      description:
        "Leverage advanced analytics tools for actionable insights, facilitating informed and strategic decision-making.",
      image: "/images/gcc/tools.svg",
    },
    {
      title: "AI & ML Integration",
      description:
        "Stay ahead in the digital landscape by incorporating machine learning and AI into your business processes.",
      image: "/images/gcc/traffic.svg",
    },
    {
      title: "Global Reach  & Scalability",
      description:
        "Benefit from a global infrastructure that scales with your business, providing low-latency access to services worldwide.",
      image: "/images/gcc/bandwidth.svg",
    },
    {
      title: "Robust Security",
      description:
        "Implement enterprise-grade security measures, ensuring the protection and compliance of sensitive data.",
      image: "/images/gcc/migrations.svg",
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
