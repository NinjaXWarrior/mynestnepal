const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Power BI, and how can it help my business in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power BI is Microsoft’s powerful data visualization and analytics tool that turns complex data into insightful dashboards and reports. At Nest Nepal, we help businesses leverage Power BI to make real-time, data-driven decisions without needing a data science background."
      }
    },
    {
      "@type": "Question",
      "name": "Can I buy a Power BI license through Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. As a certified Microsoft Partner, Nest Nepal offers official Power BI licensing in Nepal, including Power BI Pro, Premium, and Report Server. We also provide integration and local support for seamless setup."
      }
    },
    {
      "@type": "Question",
      "name": "How is Power BI different from Excel or traditional reporting tools?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While Excel is spreadsheet-based, Power BI offers interactive dashboards, real-time data connections, and AI-driven insights. It’s built for modern business intelligence with powerful visualization and self-service analytics."
      }
    },
    {
      "@type": "Question",
      "name": "What are the pricing options for Power BI in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power BI Pro and Premium licenses are available through monthly or annual plans. Nest Nepal offers competitive Power BI pricing with consultation to help you pick the right plan for your business size and goals."
      }
    },
    {
      "@type": "Question",
      "name": "Can Power BI handle real-time data and live dashboards?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power BI supports real-time analytics and live dashboards. You can track KPIs and performance metrics as they happen. Nest Nepal helps businesses set up real-time data pipelines and alert systems using Power BI."
      }
    },
    {
      "@type": "Question",
      "name": "What is Power BI Report Server, and do I need it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power BI Report Server is ideal for businesses that need to keep their reports on-premises rather than in the cloud. If your business has strict data governance needs, Nest Nepal can help you deploy and manage Report Server securely."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of support does Nest Nepal provide for Power BI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer end-to-end Power BI support, including licensing, integration with Microsoft 365 and Teams, dashboard creation, DAX query optimization, and training. Whether you're a business user or a developer, our local experts are here to assist."
      }
    },
    {
      "@type": "Question",
      "name": "Can Power BI integrate with other tools like Microsoft Planner or Teams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power BI integrates smoothly with Microsoft 365 tools like Planner, Teams, Excel, and SharePoint. You can collaborate, embed reports, or automate workflows. Nest Nepal can help configure these integrations for maximum efficiency."
      }
    },
    {
      "@type": "Question",
      "name": "Is Power BI suitable for data science and AI-powered analytics?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Definitely. Power BI supports Python, R, Azure Machine Learning, and AI visuals. We help businesses in Nepal tap into predictive analytics and data modeling using Power BI's built-in AI capabilities."
      }
    },
    {
      "@type": "Question",
      "name": "What are Power BI Custom Visuals, and how can I use them?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Custom visuals in Power BI allow you to go beyond the default charts. You can use advanced visuals like KPIs, heatmaps, funnel charts, and more. Nest Nepal can help implement or develop custom visuals tailored to your needs."
      }
    },
    {
      "@type": "Question",
      "name": "How secure is Power BI for sensitive business data?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power BI follows Microsoft’s enterprise-grade security protocols, including encryption, row-level security, and role-based access. We ensure your Power BI environment complies with both local and international data security standards."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power BI support big data and IoT analytics?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power BI integrates with Azure Synapse, Databricks, and other big data services. It's also ideal for real-time IoT analytics. Nest Nepal helps implement scalable analytics solutions with Power BI for growing businesses."
      }
    },
    {
      "@type": "Question",
      "name": "How do I start using Power BI with Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It’s simple. Contact us to discuss your goals. We’ll help you choose the right plan, set up your Power BI workspace, integrate your data sources, and provide training to your team."
      }
    }
  ]
}   
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
