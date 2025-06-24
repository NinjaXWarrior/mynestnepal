const menuItem = [
  {
    question: "What is Zoho, and how can it benefit my business?",
    answer:
      "Zoho is a cloud-based software suite offering business tools like email hosting, document collaboration, and workflow automation. It helps businesses streamline operations, improve communication, and increase productivity.",
  },
  {
    question: "Why should I choose Nest Nepal for Zoho services?",
    answer:
      "Nest Nepal is an authorized Zoho partner, offering expert setup, integration, and ongoing support. We ensure your business makes the most out of Zoho's tools with personalized consultation and local support.",
  },
  {
    question: "Which Zoho products does Nest Nepal offer?",
    answer:
      "We provide Zoho Workplace, Zoho Mail, Zoho Bigin, and related collaboration tools tailored for business communication and team productivity.",
  },
  {
    question: "What is Zoho Workplace, and what apps are included?",
    answer:
      "Zoho Workplace is a complete productivity suite with tools like Zoho Mail, Writer, Sheet, Show, WorkDrive, Cliq, and Meeting—everything your team needs to collaborate and work efficiently.",
  },
  {
    question:
      "How does Zoho Workplace compare to Google Workspace or Microsoft 365?",
    answer: `Zoho Workplace is a cost-effective alternative with similar features—like email, document sharing, and cloud storage—while offering more flexible pricing and strong data privacy.`,
  },
  {
    question: "Can I migrate my existing emails and documents to Zoho?",
    answer: `Yes! Nest Nepal offers hassle-free migration support to move your emails, documents, and data from other platforms to Zoho safely and smoothly.`,
  },
  {
    question: `How much does Zoho cost, and which plan should I choose?`,
    answer: `Zoho offers flexible pricing plans. Based on your needs, Nest Nepal will recommend the best plan during a free consultation so you get value without overpaying.`,
  },
  {
    question: `Can I access Zoho on my phone or tablet?`,
    answer: `Absolutely. Zoho apps are available on both Android and iOS, making it easy to work, chat, and manage files from anywhere.`,
  },
  {
    question: `Do you provide support and training after setup?`,
    answer: `Yes, Nest Nepal provides onboarding assistance, user training, and 24/7 support to help your team make the most out of Zoho’s tools.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
