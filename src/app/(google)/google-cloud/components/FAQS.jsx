import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: " What is Google Cloud Console?",
      answer: `The Google Cloud Console is a secure central dashboard used to deploy, scale, monitor, and manage your cloud infrastructure seamlessly.`,
    },
    {
      question:
        "How do I get an exact price quote for my business?",
      answer: `By clicking the quotation button on our site you can share your network needs, and our local engineering team will prepare a custom plan.`,
    },
    {
      question: "How can I pay for Google Cloud services in Nepal?",
      answer: `Clients can easily pay their monthly cloud bills using local Nepalese payment methods like eSewa, Khalti, FonePay, and bank transfers.`,
    },
    {
      question: "What database types can I manage inside the dashboard?",
      answer: `You can easily set up and scale high-performance SQL relational databases or flexible NoSQL document storage options using one screen.`,
    },
    {
      question: "How does Google Cloud handle API management?",
      answer: `The central console offers smart tools to build, secure, analyze, and scale your backend APIs across all active software deployments.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
