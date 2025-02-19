import BenefitsReusable from "@/components/reusables/BenefitsReusable";

const hostingData = {
  topTitle: "Bigin",
  topDescription: "Get all these features with our bigin plans.",
  features: [
    {
      title: "Pipeline Management",
      description:
        "Easy deal tracking with drag-and-drop, multi-sales pipeline management. ",
      image: "/images/bigin/settings.svg",
    },
    {
      title: "Contact & Deal Management",
      description:
        "Store, manage, and track all customer interactions in one place and their customization.",
      image: "/images/bigin/backups.svg",
    },
    {
      title: "Workflow Automation",
      description:
        "Reduce manual work with predefined workflows, email sequences & follow-ups for communication.",
      image: "/images/bigin/tools.svg",
    },
    {
      title: "Multi-channel Communications",
      description:
        "Communicate with customers directly from the CRM or through various social media channels.",
      image: "/images/bigin/traffic.svg",
    },
    {
      title: "Seamless Integration",
      description:
        "Connect with the Zoho Ecosystem and integrate with tools like Google Workspace, Microsoft 365, and more.",
      image: "/images/bigin/bandwidth.svg",
    },
    {
      title: "Remote Access",
      description:
        "Manage deals and contacts anywhere with our Cloud Based Access and mobile app.",
      image: "/images/bigin/migrations.svg",
    },
  ],
};

const Page = () => {
  return (
    <div>
      <BenefitsReusable
        primaryColor="#0ECA6D"
        secondaryColor="#BFFFDF"
        title={hostingData.topTitle}
        subtitle={hostingData.topDescription}
        features={hostingData.features}
      />
    </div>
  );
};

export default Page;
