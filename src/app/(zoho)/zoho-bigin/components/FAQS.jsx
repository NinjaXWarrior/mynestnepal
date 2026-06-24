import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
  {
    question: "What is the difference between Zoho Bigin and Zoho CRM?",
    answer: "Zoho Bigin is a simple, budget-friendly pipeline tool, while Zoho CRM is a fully custom platform supporting advanced blueprints, territory rules, and custom database modules."
  },
  {
    question: "Can I upgrade from Zoho Bigin to Zoho CRM later?",
    answer: "Yes, Zoho provides a direct and secure data migration path so you can transfer your contacts, pipelines, and notes to Zoho CRM as your business operations grow."
  },
  {
    question: "What is Zoho MCP for Bigin?",
    answer: "Zoho MCP lets AI tools like ChatGPT or Claude securely connect to your pipelines, allowing you to run tasks and retrieve data using simple natural language prompts."
  },
  {
    question: "Are custom database modules supported in Bigin?",
    answer: "No, Bigin uses a set of pre-defined standard modules to maintain simple operations. If your team needs custom database modules, you can migrate to Zoho CRM."
  },
  {
    question: "Can we use Zoho Bigin on mobile phones?",
    answer: "Yes, Bigin has a fast mobile app for iOS and Android, allowing field teams to scan business cards, log customer calls, and update active deals from anywhere."
  }
];
  return <FAQ menuItem={menuItem} primaryColor="#0ECA6D" />;
}

export default FAQS;
