import React from "react";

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
      "name": "Which hosting plan is suitable for my needs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shared Hosting: Best for personal blogs and small websites.\n
Cloud Hosting: Suitable for growing businesses needing scalability.\n
WordPress Hosting: Optimized for WordPress websites with enhanced performance.\n
eCommerce Hosting: Designed for online stores requiring secure transactions.\n
VPS Hosting: Ideal for websites needing dedicated resources and greater control.\n
Our team can assist you in selecting the most appropriate plan based on your goals."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer domain registration services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal provides domain registration and management services. You can search and register your domain names directly through our platform."
      }
    },
    {
      "@type": "Question",
      "name": "Are SSL certificates included with hosting plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! All our hosting plans come with free SSL certificates to ensure secure data transmission and enhance website credibility."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing website to Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer free website migration services. Our technical team will handle the entire process with minimal downtime."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of customer support is available?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal provides 24/7 customer support via live chat, email, and phone. Our support team is always ready to assist you."
      }
    },
    {
      "@type": "Question",
      "name": "Is it possible to upgrade my hosting plan later?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, our hosting plans are scalable. You can upgrade or downgrade anytime based on your website's evolving needs."
      }
    },
    {
      "@type": "Question",
      "name": "Do you support CMS platforms like WordPress?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Certainly! Our hosting is optimized for popular CMS platforms like WordPress, Joomla, and Drupal."
      }
    },
    {
      "@type": "Question",
      "name": "What is your uptime guarantee?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We guarantee a 99.9% uptime for all hosting services, ensuring your website remains accessible around the clock."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden fees in your hosting plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, we follow transparent pricing. All charges are clearly listed during signup with no hidden fees."
      }
    },
    {
      "@type": "Question",
      "name": "What email solutions do you offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google Workspace: Professional email and collaboration tools.\n
Microsoft 365: Cloud-based productivity and email services.\n
Zoho Mail: Secure and ad-free email hosting.\n
Zoho Workplace: Integrated suite of productivity apps."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer CRM solutions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Zoho CRM: Comprehensive customer relationship management platform.\n
Bigin by Zoho CRM: Simplified CRM for small businesses."
      }
    },
    {
      "@type": "Question",
      "name": "Can I integrate cloud services like AWS or Google Cloud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer integration and support for AWS and Google Cloud Console to help you leverage powerful cloud resources."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide software integrations for collaboration and creativity?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Adobe Creative Cloud: Access to industry-leading creative apps.\n
Zoom: Secure video conferencing and communication tools."
      }
    },
    {
      "@type": "Question",
      "name": "How can I contact Nest Nepal for support or inquiries?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Phone: +977-9815-1111-99 (Sun–Fri, 8:00 AM – 5:00 PM)\n
Email: support@nestwebhost.com\n
Live Chat: Available on our website for instant help."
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
