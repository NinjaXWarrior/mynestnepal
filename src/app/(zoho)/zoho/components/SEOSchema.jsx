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
      "name": "What is Zoho, and how can it benefit my business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Zoho is a cloud-based software suite offering business tools like email hosting, document collaboration, and workflow automation. It helps businesses streamline operations, improve communication, and increase productivity."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose Nest Nepal for Zoho services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal is an authorized Zoho partner, offering expert setup, integration, and ongoing support. We ensure your business makes the most out of Zoho's tools with personalized consultation and local support."
      }
    },
    {
      "@type": "Question",
      "name": "Which Zoho products does Nest Nepal offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide Zoho Workplace, Zoho Mail, Zoho Bigin, and related collaboration tools tailored for business communication and team productivity."
      }
    },
    {
      "@type": "Question",
      "name": "What is Zoho Workplace, and what apps are included?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Zoho Workplace is a complete productivity suite with tools like Zoho Mail, Writer, Sheet, Show, WorkDrive, Cliq, and Meeting—everything your team needs to collaborate and work efficiently."
      }
    },
    {
      "@type": "Question",
      "name": "How does Zoho Workplace compare to Google Workspace or Microsoft 365?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Zoho Workplace is a cost-effective alternative with similar features—like email, document sharing, and cloud storage—while offering more flexible pricing and strong data privacy."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing emails and documents to Zoho?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Nest Nepal offers hassle-free migration support to move your emails, documents, and data from other platforms to Zoho safely and smoothly."
      }
    },
    {
      "@type": "Question",
      "name": "How much does Zoho cost, and which plan should I choose?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Zoho offers flexible pricing plans. Based on your needs, Nest Nepal will recommend the best plan during a free consultation so you get value without overpaying."
      }
    },
    {
      "@type": "Question",
      "name": "Can I access Zoho on my phone or tablet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Zoho apps are available on both Android and iOS, making it easy to work, chat, and manage files from anywhere."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide support and training after setup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal provides onboarding assistance, user training, and 24/7 support to help your team make the most out of Zoho’s tools."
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
