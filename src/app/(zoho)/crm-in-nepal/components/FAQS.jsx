const menuItem = [
  {
    question:
      "Does Zoho CRM offer any type of automation feature to improve customer engagement?",
    answer:
      "Yes, Zoho CRM provides advanced marketing automation workflows to nurture leads, personalize campaigns, and automate marketing tasks. This enhances customer engagement and improves marketing ROI for businesses.",
  },
  {
    question:
      "How can implementing a CRM system improve customer retention and loyalty for Nepali businesses?",
    answer:
      "CRM systems help SME businesses in Nepal personalize customer interactions, improve communication, and provide better service, leading to increased customer satisfaction, retention, and loyalty.",
  },
  {
    question:
      "Can Bigin CRM be easily accessed on mobile devices for sales teams on the go in Nepal?",
    answer:
      "Yes. Zoho CRM integrates seamlessly with Zoho apps (Books, Desk, Campaigns, and more), as well as third-party platforms like Google Workspace, Microsoft 365, Slack, Shopify, Hubspot, and many more.",
  },
  {
    question:
      "Can Zoho CRM integrate with e-commerce platforms to streamline online sales and customer data?",
    answer:
      "Yes, Zoho CRM offers integrations with various e-commerce platforms, enabling businesses to centralize online sales data, automate order processing, and enhance customer service efficiency.",
  },
  {
    question:
      "How does Zoho CRM handle data security and compliance with regulations in Nepal?",
    answer: ` Zoho CRM prioritizes data security with robust measures and complies with relevant data protection regulations. This ensures businesses in Nepal can securely manage customer data and maintain trust.`,
  },
  {
    question:
      "Is Bigin by Zoho suitable for microbusinesses in Nepal with very limited budgets?",
    answer: ` Yes, Bigin by Zoho is designed as a cost-effective CRM, ideal for microbusinesses and startups in Nepal. It offers essential CRM features at an affordable price point. `,
  },
  {
    question: `How easy can someone new to CRM software set up and start using Bigin CRM?`,
    answer: ` Bigin is designed to be a user-friendly CRM, emphasizing ease of setup and use. Its intuitive interface makes it simple for beginners to manage customer relationships. `,
  },
  {
    question: `What are the essential CRM integration services that Nest Nepal provides to local businesses?`,
    answer: `Nest Nepal offers CRM integration services to connect Zoho CRM with other business tools, ensuring seamless data flow and streamlined workflows for businesses in Nepal.`,
  },
  {
    question: `Is the AI of Zoho CRM fit for Nepali businesses?`,
    answer: `Zoho CRM utilizes AI to analyze sales data, forecast trends, and identify opportunities. This helps businesses in Nepal make informed decisions, optimize sales strategies, and improve revenue.`,
  },
  {
    question: `What are the key differences between Bigin and Zoho CRM, and which is better for my needs?`,
    answer: ` Bigin is a simplified CRM focused on pipeline management for small businesses, while Zoho CRM is a comprehensive suite for larger enterprises needing advanced features. You can check our plans and pricing for both and decide for yourselves. If you’re still confused, contact our support team today.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
