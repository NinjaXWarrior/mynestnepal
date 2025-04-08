const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is Zoho CRM,  and how can it benefit my business?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoho CRM is a cloud-based customer relationship management (CRM) platform designed to help businesses manage leads, sales, automation, and customer interactions. It can be very beneficial for your business, offering automated sales and marketing workflows, centralized customer data management, seamless integration with third-party tools, AI-powered insights, and even scalability for businesses of all sizes.

Nest Nepal provides expert Zoho CRM setup, customization, and integration services to help your business streamline its sales and operations."
    }
  },{
    "@type": "Question",
    "name": "Why should I choose Nest Nepal for Zoho CRM Services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You should choose Nest Nepal, as we can offer custom Zoho CRM solutions tailored to your business needs, expert integration with existing software and third-party tools, 24/7 expert support and training, and affordable pricing plans for businesses of all sizes."
    }
  },{
    "@type": "Question",
    "name": "Can I integrate Zoho CRM with other tools my business uses?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, Zoho CRM integrates seamlessly with Zoho apps (Books, Desk, Campaigns, etc.) and third-party platforms like Google Workspace, Microsoft 365, Slack, Shopify, Hubspot, and many more."
    }
  },{
    "@type": "Question",
    "name": "How does Zoho CRM help in increasing sales?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoho CRM automates sales processes, provides AI-powered insights, and enhances lead tracking. Its features include effectively organizing customer interactions, automating deals and workflows, and providing real-time analytics and reporting."
    }
  },{
    "@type": "Question",
    "name": "Is Zoho CRM suitable for small businesses?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Zoho CRM is designed to cater to businesses of all sizes, offering affordable pricing, robust features, and scalable plans that suit startups, small businesses, and even large enterprises."
    }
  },{
    "@type": "Question",
    "name": "How long does it take for Nest Nepal to set up Zoho CRM?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "The implementation time depends on your business requirements, data migration, and customizations. Typically, it takes 1-4 weeks for a full setup, including integration and training."
    }
  },{
    "@type": "Question",
    "name": "How much does Zoho CRM cost with Nest Nepal’s services?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal offers different pricing plans for affordable Zoho CRM implementation and support services based on your needs. Contact us for a custom quote."
    }
  },{
    "@type": "Question",
    "name": "How do I get started with Zoho CRM services from Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Getting started is easy. Contact Nest Nepal for a free consultation, and we’ll guide you through setup, integration, and training. Our industry-expert consultants are available at your service 24/7."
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
