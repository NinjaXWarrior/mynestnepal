import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What is Power BI, and how can it help my business in Nepal?",
      answer: `Power BI is Microsoft’s powerful data visualization and analytics tool that turns complex data into insightful dashboards and reports. At Nest Nepal, we help businesses leverage Power BI to make real-time, data-driven decisions without needing a data science background.`,
    },
    {
      question: "Can I buy a Power BI license through Nest Nepal?",
      answer: `Absolutely. As a certified Microsoft Partner, Nest Nepal offers official Power BI licensing in Nepal, including Power BI Pro, Premium, and Report Server. We also provide integration and local support for seamless setup.`,
    },
    {
      question:
        "How is Power BI different from Excel or traditional reporting tools?",
      answer: `While Excel is spreadsheet-based, Power BI offers interactive dashboards, real-time data connections, and AI-driven insights. It’s built for modern business intelligence with powerful visualization and self-service analytics.`,
    },
    {
      question: "What are the pricing options for Power BI in Nepal?",
      answer: `Power BI Pro and Premium licenses are available through monthly or annual plans. Nest Nepal offers competitive Power BI pricing with consultation to help you pick the right plan for your business size and goals.`,
    },
    {
      question: "Can Power BI handle real-time data and live dashboards?",
      answer: ` Yes, Power BI supports real-time analytics and live dashboards. You can track KPIs and performance metrics as they happen. Nest Nepal helps businesses set up real-time data pipelines and alert systems using Power BI.`,
    },
    {
      question: "What is Power BI Report Server, and do I need it?",
      answer: `Power BI Report Server is ideal for businesses that need to keep their reports on-premises rather than in the cloud. If your business has strict data governance needs, Nest Nepal can help you deploy and manage Report Server securely.`,
    },
    {
      question: "What kind of support does Nest Nepal provide for Power BI?",
      answer: `We offer end-to-end Power BI support, including licensing, integration with Microsoft 365 and Teams, dashboard creation, DAX query optimization, and training. Whether you're a business user or a developer, our local experts are here to assist.`,
    },
    {
      question:
        "Can Power BI integrate with other tools like Microsoft Planner or Teams?",
      answer: `Yes, Power BI integrates smoothly with Microsoft 365 tools like Planner, Teams, Excel, and SharePoint. You can collaborate, embed reports, or automate workflows. Nest Nepal can help configure these integrations for maximum efficiency.`,
    },
    {
      question:
        "Is Power BI suitable for data science and AI-powered analytics?",
      answer: `Definitely. Power BI supports Python, R, Azure Machine Learning, and AI visuals. We help businesses in Nepal tap into predictive analytics and data modeling using Power BI's built-in AI capabilities.`,
    },
    {
      question: "What are Power BI Custom Visuals, and how can I use them?",
      answer: ` Custom visuals in Power BI allow you to go beyond the default charts. You can use advanced visuals like KPIs, heatmaps, funnel charts, and more. Nest Nepal can help implement or develop custom visuals tailored to your needs.`,
    },
    {
      question: "How secure is Power BI for sensitive business data?",
      answer: `Power BI follows Microsoft’s enterprise-grade security protocols, including encryption, row-level security, and role-based access. We ensure your Power BI environment complies with both local and international data security standards.`,
    },
    {
      question: "Does Power BI support big data and IoT analytics?",
      answer: `Yes, Power BI integrates with Azure Synapse, Databricks, and other big data services. It's also ideal for real-time IoT analytics. Nest Nepal helps implement scalable analytics solutions with Power BI for growing businesses.`,
    },
    {
      question: "How do I start using Power BI with Nest Nepal?",
      answer: ` It’s simple. Contact us to discuss your goals. We’ll help you choose the right plan, set up your Power BI workspace, integrate your data sources, and provide training to your team.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
