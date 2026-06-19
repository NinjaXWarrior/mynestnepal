import FAQ from "@/components/reusables/FAQ";

function FAQS() {
const menuItem = [
  {
    question:
      "What is the main difference between Power BI Pro and Premium Per User?",
    answer: `Power BI Pro supports 1GB dataset sizes and 8 daily refreshes, while Premium supports up to 100GB datasets, 48 daily refreshes, and advanced AI tools.`,
  },
  {
    question:
      "Can users view Power BI reports without a paid per-user license?",
    answer: `Yes, but only if your company purchases a high-tier Fabric capacity plan, which allows unlimited free viewers to view shared dashboards.`,
  },
  {
    question: "Does Power BI integrate with other Microsoft 365 applications?",
    answer: `Yes, you can easily embed interactive charts and reports directly into Microsoft Teams, PowerPoint, Excel, and Outlook for seamless sharing.`,
  },
  {
    question: "How does Power BI secure sensitive business data?",
    answer: `Power BI provides enterprise-level security with row-level security (RLS), multi-factor logins, data encryption, and full access controls.`,
  },
  {
    question: "How do I start using Power BI with Nest Nepal?",
    answer: `It’s simple. Contact us to discuss your goals. We’ll help you choose the right plan, set up your Power BI workspace, integrate your data sources, and provide training to your team.`,
  },
];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
