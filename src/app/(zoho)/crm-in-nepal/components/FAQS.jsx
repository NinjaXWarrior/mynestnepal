const menuItem = [
  {
    question: "What is a CRM, and how does it help businesses in Nepal?",
    answer:
      "A CRM (Customer Relationship Management) system helps businesses organize contacts, automate tasks, and manage sales pipelines—saving time and boosting productivity, whether you're in Kathmandu or Pokhara.",
  },
  {
    question: "Why should my business in Nepal use a CRM system at all?",
    answer:
      "CRM helps you follow up faster, track leads better, and never miss a sales opportunity. It’s like having a digital assistant for your business.",
  },
  {
    question: "Is CRM software suitable for small businesses in Nepal?",
    answer:
      "Yes. CRM tools are perfect for small businesses—affordable, easy to use, and powerful enough to organize customer data and automate daily workflows.",
  },
  {
    question: "How do I choose the right CRM for my business in Nepal?",
    answer:
      "Look for ease of use, local support, mobile access, integrations (email, calls, accounting), and a price that fits your budget. A good CRM should match your business process, not the other way around.",
  },
  {
    question: "Can I get support and consultation locally in Nepal?",
    answer: `Absolutely. Local providers like Nest Nepal offer CRM onboarding, support, and consultation so you can make the most of your system, without language or timezone barriers.`,
  },
  {
    question: "Will my team in Nepal be able to adapt to a CRM easily?",
    answer: `Modern CRMs are designed to be user-friendly. With proper onboarding, even non-tech users can learn the basics fast and see the value in days, not weeks.`,
  },
  {
    question: `Is CRM data secure and reliable in the Nepali context?`,
    answer: `Yes. Reputable CRM systems use cloud infrastructure with strong data encryption, access controls, and backups, ensuring your data is secure and always accessible.`,
  },
  {
    question: `How much does it cost to get started with a CRM in Nepal?`,
    answer: `Pricing varies, but many CRMs offer scalable plans starting as low as a few hundred rupees per month. You only pay for what you need, and you can upgrade as your business grows.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
