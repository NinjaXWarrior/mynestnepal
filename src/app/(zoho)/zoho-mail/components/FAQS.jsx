const menuItem = [
  {
    question: "What is Zoho Mail ?",
    answer:
      "Zoho Mail is an email hosting solution provided by Zoho. It offers a secure and reliable platform for businesses to manage their email accounts, calendars, contacts, and tasks. Zoho Mail can be accessed through webmail, mobile apps, and desktop clients.",
  },
  {
    question: "What are the benefits of using Zoho Mail ?",
    answer:
      "Zoho Mail offers several benefits, including: Professional email accounts: You can create custom email addresses with your domain name for a more professional appearance. Collaboration tools: Collaborate seamlessly with colleagues through shared calendars, document editing, and real-time communication. Enhanced productivity: Access your emails, documents, and other tools from anywhere, at any time, on any device. Security and privacy: Zoho prioritizes data security and provides features like encryption, spam filters, and privacy controls to protect your information.",
  },
  {
    question: "Can I use my existing domain with Zoho Mail ?",
    answer:
      "Yes, Zoho Mail offers mobile apps for both iOS and Android devices. You can download the Zoho Mail app from the respective app stores and access your emails, calendars, and contacts on the go.",
  },
  {
    question: "Can I access Zoho Mail from mobile devices ?",
    answer:
      "By purchasing Zoho products through Nest Nepal, you can benefit from our specialized knowledge and support in implementing and integrating Zoho solutions. We can assist you in selecting the right Zoho products for your business and provide ongoing technical support.",
  },
  {
    question: "Does Zoho Mail provide a web-based interface?",
    answer: `Yes, Zoho Mail offers a web-based interface known as Zoho Mail Lite. It provides a user-friendly interface accessible through any web browser, allowing you to manage your emails, folders, settings, and other features conveniently.`,
  },
  {
    question: "Can I integrate Zoho Mail with other applications?",
    answer: `Yes, Zoho Mail offers integration capabilities with various third-party applications and services. It allows you to connect with popular tools like CRM systems, project management software, and more, enabling seamless data exchange and workflow automation.`,
  },
  {
    question: `What is the pricing structure for Zoho Mail?`,
    answer: `Nest Nepal offers different pricing plans for Zoho Mail based on the number of users and the features required. The pricing is typically based on a subscription model, and you can choose the plan that best fits your organization's needs. For detailed pricing information, please visit Zoho Mail’s page on our website or contact the sales team.`,
  },
  {
    question: `Does Nest Nepal offer technical support for Zoho Mail?`,
    answer: `Yes, Nest Nepal provides ongoing technical support for Zoho Mail. We are available to address any technical issues, answer questions, and provide assistance to ensure the smooth operation of your Zoho mail.`,
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
