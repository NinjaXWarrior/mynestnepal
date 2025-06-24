const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is a CRM, and how does it help businesses in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "A CRM (Customer Relationship Management) system helps businesses organize contacts, automate tasks, and manage sales pipelines—saving time and boosting productivity, whether you're in Kathmandu or Pokhara."
    }
  },{
    "@type": "Question",
    "name": "Why should my business in Nepal use a CRM system at all?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "CRM helps you follow up faster, track leads better, and never miss a sales opportunity. It’s like having a digital assistant for your business."
    }
  },{
    "@type": "Question",
    "name": "Is CRM software suitable for small businesses in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. CRM tools are perfect for small businesses—affordable, easy to use, and powerful enough to organize customer data and automate daily workflows."
    }
  },{
    "@type": "Question",
    "name": "How do I choose the right CRM for my business in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Look for ease of use, local support, mobile access, integrations (email, calls, accounting), and a price that fits your budget. A good CRM should match your business process, not the other way around."
    }
  },{
    "@type": "Question",
    "name": "Can I get CRM support and consultation locally in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Absolutely. Local providers like Nest Nepal offer CRM onboarding, support, and consultation so you can make the most of your system, without language or timezone barriers."
    }
  },{
    "@type": "Question",
    "name": "Will my team in Nepal be able to adapt to a CRM easily?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Modern CRMs are designed to be user-friendly. With proper onboarding, even non-tech users can learn the basics fast and see the value in days, not weeks."
    }
  },{
    "@type": "Question",
    "name": "Is CRM data secure and reliable in the Nepali context?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Reputable CRM systems use cloud infrastructure with strong data encryption, access controls, and backups, ensuring your data is secure and always accessible."
    }
  },{
    "@type": "Question",
    "name": "How much does it cost to get started with a CRM in Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Pricing varies, but many CRMs offer scalable plans starting as low as a few hundred rupees per month. You only pay for what you need, and you can upgrade as your business grows."
    }
  }]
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
