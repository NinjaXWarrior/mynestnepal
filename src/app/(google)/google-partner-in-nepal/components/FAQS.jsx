import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What does it mean to be a Google Cloud Partner in Nepal?",
      answer: `Being a Google Cloud Partner means Nest Nepal is officially recognized by Google to provide expert support, cloud solutions, and consulting services for businesses using Google Cloud products in Nepal.`,
    },
    {
      question: "What services do Google Cloud Partners like Nest Nepal offer?",
      answer: `We help with Google Cloud Platform (GCP) setup, cloud hosting, Workspace (formerly G Suite) deployment, cloud migration, server management, billing, and ongoing support tailored to your business.`,
    },
    {
      question: "Is Google Cloud available in Nepal?",
      answer: `Yes, businesses in Nepal can access all Google Cloud services, including GCP, Google Workspace, cloud storage, and more, through certified partners like Nest Nepal.`,
    },
    {
      question: "How can Google Cloud benefit my business in Nepal?",
      answer: `Google Cloud offers scalable infrastructure, secure cloud storage, real-time collaboration tools, and advanced data analytics — all designed to improve efficiency and reduce IT costs.`,
    },
    {
      question: "How much does Google Cloud cost in Nepal?",
      answer: `Pricing depends on the services you use. Google Cloud offers flexible pay-as-you-go models. Nest Nepal also provides local billing support and pricing consultation based on your needs.`,
    },
    {
      question: "Can Nest Nepal help with Google Cloud migration?",
      answer: `We specialize in smooth and secure migration from on-premise or other platforms to Google Cloud, including emails, files, and databases.`,
    },
    {
      question: "Is Google Workspace part of Google Cloud?",
      answer: `Yes. Google Workspace (formerly G Suite) is a core part of the Google Cloud suite, offering productivity tools like Gmail, Drive, Meet, Docs, and more for business collaboration.`,
    },
    {
      question: "Can I get local support for Google Cloud issues in Nepal?",
      answer: `Yes. As your local Google Cloud Partner, Nest Nepal provides dedicated support, consultation, and quick troubleshooting to ensure your business runs smoothly in the cloud.`,
    },
    {
      question: "Does Google Cloud offer hosting services for websites?",
      answer: `Yes! Google Cloud supports high-performance website hosting, including WordPress, with scalable and secure infrastructure. We also assist with setup and server management.`,
    },
    {
      question: "How do I get started with Google Cloud through Nest Nepal?",
      answer: `Simply contact our team. We'll assess your business needs and guide you through the setup, subscription, migration, and optimization process — making your cloud journey effortless.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
