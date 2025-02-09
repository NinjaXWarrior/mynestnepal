import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Office 2024",
  topDescription: "Get all these features with our Office 2024 plans.",
  features: [
    {
      title: "Powerful Productivity Tools",
      description:
        "Get Word, Excel, PowerPoint, and more with cutting-edge features. ",
      image: "/images/microsoft/settings.svg",
    },
    {
      title: "Seamless Cloud Integration",
      description:
        "Access your files anytime, anywhere, with OneDrive’s secure cloud storage",
      image: "/images/microsoft/backups.svg",
    },
    {
      title: "Real-Time Collaboration",
      description:
        "Collaborate effortlessly with Teams and co-author documents in real time.",
      image: "/images/microsoft/tools.svg",
    },
    {
      title: " Customizable Templates",
      description:
        "Streamline your tasks with professional templates for documents, presentations, and spreadsheets.",
      image: "/images/microsoft/traffic.svg",
    },
    {
      title: "Enhanced Security",
      description:
        "Protect your data with industry-leading security and compliance features.",
      image: "/images/microsoft/bandwidth.svg",
    },
    {
      title: "Multi-Device Compatibility",
      description:
        "Work across PCs, Macs, tablets, and smartphones with a unified experience.",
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
