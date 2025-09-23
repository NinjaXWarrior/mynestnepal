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
      "name": "What is Web Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Web hosting is the service that stores your website's files and makes them accessible online. Nest Nepal provides dependable hosting on SSD-powered servers tuned for speed and performance throughout Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "What types of web hosting are available at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers shared hosting, reseller hosting, cloud hosting, and VPS hosting in Nepal, which are perfect for startups, bloggers, companies, and enterprises needing dependable and scalable solutions."
      }
    },
    {
      "@type": "Question",
      "name": "What is VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "VPS hosting gives you your own dedicated chunk of server power. Instead of sharing a cramped dorm room with roommates, you get your own apartment with better performance, tighter security, and full control."
      }
    },
    {
      "@type": "Question",
      "name": "What is Cloud Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cloud hosting spreads your website across multiple servers. If one server fails, others immediately take over. It's more reliable and handles heavy traffic without crashing."
      }
    },
    {
      "@type": "Question",
      "name": "What does 99.9% uptime mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It means your website stays live almost all year; about 8 hours of downtime in 12 months. Most downtime is planned maintenance, not unexpected crashes."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose Nest Nepal for web hosting in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal is local, fast, affordable, and reliable. Plus, we provide real human support, something international companies often fail to deliver."
      }
    },
    {
      "@type": "Question",
      "name": "Is cloud hosting better than traditional hosting for businesses in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, for most growing businesses. Cloud hosting scales with you and won’t crash under sudden traffic spikes. The small extra cost is worth it for long-term growth."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host my Nepali business website with a .com.np domain on Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal fully supports .com.np domains. Local domains help improve search rankings in Nepal and build customer trust. We handle domain registration and setup for you."
      }
    },
    {
      "@type": "Question",
      "name": "How fast is Nest Nepal's web hosting for visitors inside Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal uses SSDs and smart caching, ensuring fast website loading speeds across Nepal, whether your visitors are in Kathmandu, Pokhara, or anywhere else."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing website to Nest Nepal's hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Website migration is free, and our team ensures a smooth transfer so your visitors won’t even notice the switch."
      }
    },
    {
      "@type": "Question",
      "name": "What factors should I consider when choosing a web hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The key factors are uptime reliability, website loading speed, and responsive customer support. Everything else is just marketing fluff."
      }
    },
    {
      "@type": "Question",
      "name": "Can I create a custom business email (e.g., info@yourbusiness.com)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every plan includes free business email. A professional email address improves credibility compared to using personal accounts like Gmail."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal offer Google Workspace or Microsoft 365 setup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal is an official partner for both Google Workspace and Microsoft 365. We provide genuine licenses, setup, and renewals; no pirated software."
      }
    },
    {
      "@type": "Question",
      "name": "What other software and cloud services does Nest Nepal provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal provides Adobe Creative Cloud, Zoho CRM, Zoom, and other genuine software licenses for businesses in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a Dashain and Tihar discount on web hosting or VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal offers Dashain and Tihar discounts on shared hosting, VPS, and cloud hosting plans. Festive discounts are available for Nepali businesses and personal websites."
      }
    },
    {
      "@type": "Question",
      "name": "How do I avail of Dashain or Tihar offers on software or hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simply select the plans labeled for the festival on Nest Nepal's website or contact support to have the Dashain/Tihar discount applied to your account."
      }
    },
    {
      "@type": "Question",
      "name": "Will there be support during Dashain and Tihar holidays?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal's support team operates 24/7, ensuring your website, VPS, or software services remain online and secure even during Dashain and Tihar."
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
