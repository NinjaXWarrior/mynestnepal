import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What is Bigin by Zoho, and how is it different from Zoho CRM?",
      answer: `Bigin by Zoho is a simplified version of Zoho CRM, designed for small businesses needing essential CRM features without complexity. It focuses on pipeline management, automation, and easy integrations, making it faster and more affordable than full-scale CRMs.`,
    },
    {
      question: "Why Choose Bigin by Zoho with Nest Nepal?",
      answer: `You should choose Nest Nepal to offer you Bigin services as we offer expert-tailored solutions for your business needs. We also integrate Bigin with your existing tools as well as provide training and support accordingly.`,
    },
    {
      question: "What are the key benefits of using Bigin by Zoho?",
      answer: `Bigin by Zoho is beneficial, especially if you're a small business or a start-up as you can use Bigin after a single expert session. You can also save time with smart automation and manage your CRM on the go from your smartphone.`,
    },
    {
      question: "Can Bigin by Zoho integrate with my existing tools?",
      answer: `Yes! Bigin integrates with Google Workspace & Microsoft 365, Email, Phone & Messaging Platforms, and accounting software like Zoho Books, QuickBooks, etc. You can even integrate Bigin with E-commerce & Payment Solutions like Shopify, Paypal, etc.`,
    },
    {
      question: "How much does Bigin by Zoho cost?",
      answer: `Bigin by Zoho offers affordable pricing with Nest Nepal's expert setup, integration, and training to help you maximize its features.`,
    },
    {
      question: "Is it possible to upgrade to Zoho CRM when I outgrow Bigin?",
      answer: `Yes, you can easily upgrade to Zoho CRM if you think your needs have outgrown Bigin. Our one-click data migration program allows you to move all your existing records in Bigin to Zoho CRM so that you can continue to grow your business without any interruption whatsoever.`,
    },
    {
      question:
        "How do I get started with Bigin by Zoho services from Nest Nepal?",
      answer: `It's simple, contact Nest Nepal today to book your appointment, and we'll help you set up, customize, and optimize Bigin CRM for your business needs.`,
    },
  ];
  return <FAQ menuItem={menuItem} primaryColor="#0ECA6D" />;
}

export default FAQS;
