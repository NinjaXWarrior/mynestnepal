const menuItem = [
  {
    question: "What are Zia Agents in Zoho CRM?",
    answer: `Zia Agents are autonomous digital employees that can qualify leads, schedule meetings, and create sales quotes without requiring manual work.`,
  },
  {
    question: "Can we migrate our current sales data to Zoho CRM?",
    answer:
      "Yes. Our local team helps you securely migrate your existing contacts, leads, and deal history from legacy systems to Zoho CRM with zero data loss.",
  },
  {
    question: "Can we use other AI models instead of Zia inside Zoho CRM?",
    answer:
      "Yes. Using a Model Context Protocol (MCP), administrators can securely connect custom large language models like Claude or ChatGPT to power your daily CRM AI prompts.",
  },
  {
    question: "What is Teamspaces and how does it integrate with Zoho Projects?",
    answer:
      "Teamspaces are dedicated shared workspaces for specific departments. You can view, manage, and complete ongoing project tasks directly alongside your client records.",
  },
  {
    question: "Can we connect other business applications to Zoho CRM? ",
    answer:
      "Yes. Zoho CRM includes more than 1,100 ready-to-use integrations, making it easy to connect your marketing, finance, and communication platforms without custom development. ",
  }
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
