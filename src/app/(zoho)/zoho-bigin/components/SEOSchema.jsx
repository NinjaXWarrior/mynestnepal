const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
  {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is Bigin by Zoho, and how is it different from Zoho CRM?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Bigin by Zoho is a simplified version of Zoho CRM, designed for small businesses needing essential CRM features without complexity. It focuses on pipeline management, automation, and easy integrations, making it faster and more affordable than full-scale CRMs."
    }
  },{
    "@type": "Question",
    "name": "Why should I choose Bigin by Zoho with Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You should choose Nest Nepal to offer you Bigin services as we offer expert-tailored solutions for your business needs. We also integrate Bigin with your existing tools as well as provide training and support accordingly."
    }
  },{
    "@type": "Question",
    "name": "What are the key benefits of using Bigin by Zoho?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Bigin by Zoho is beneficial, especially if you're a small business or a start-up as you can use Bigin after a single expert session. You can also save time with smart automation and manage your CRM on the go from your smartphone."
    }
  },{
    "@type": "Question",
    "name": "Can Bigin by Zoho integrate with my existing tools?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes! Bigin integrates with Google Workspace & Microsoft 365, Email, Phone & Messaging Platforms, and accounting software like Zoho Books, QuickBooks, etc. You can even integrate Bigin with E-commerce & Payment Solutions like Shopify, Paypal, etc."
    }
  },{
    "@type": "Question",
    "name": "How much does Bigin by Zoho cost?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Bigin by Zoho offers affordable pricing starting at Rs. 980/month/user. 

Nest Nepal provides expert setup, integration, and training to help you maximize its features. Contact us for a custom quote!"
    }
  },{
    "@type": "Question",
    "name": "Is it possible to upgrade to Zoho CRM when I outgrow Bigin?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, you can easily upgrade to Zoho CRM if you think your needs have outgrown Bigin. Our one-click data migration program allows you to move all your existing records in Bigin to Zoho CRM so that you can continue to grow your business without any interruption whatsoever."
    }
  },{
    "@type": "Question",
    "name": "How do I get started with Bigin by Zoho services from Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It’s simple. Contact Nest Nepal today to book your appointment, and we’ll help you set up, customize, and optimize Bigin CRM for your business needs."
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
