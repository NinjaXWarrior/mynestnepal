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
        "text": "It means your website stays live almost all year, about 8 hours of downtime in 12 months. Most downtime is planned maintenance, not unexpected crashes."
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
        "text": "Yes, for most growing businesses. Cloud hosting scales with you and won't crash under sudden traffic spikes. The small extra cost is worth it for long-term growth."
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
        "text": "Yes. Website migration is free, and our team ensures a smooth transfer so your visitors won't even notice the switch."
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
      "name": "Can I create a custom business email?",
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
        "text": "Yes. Nest Nepal is an official partner for both Google Workspace and Microsoft 365. We provide genuine licenses, setup, and renewals—no pirated software."
      }
    },
    {
      "@type": "Question",
      "name": "What other software and cloud services does Nest Nepal provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal provides Adobe Creative Cloud, Zoho CRM, Zoom, and other genuine software licenses for businesses in Nepal."
      }
    }
  ]
}
      `,
    };
  };

  const productSchema = () => {
    return {
      __html: `[
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Cloud Thikka",
    "description": "1 Website, 5GB nvme-SSD Storage, Weekly Backups, Free SSL, 10 Emails, Managed WordPress, 24/7 Support.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "NPR",
      "price": "150",
      "url": "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially&promocode=NONE"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.4",
      "reviewCount": "297"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Cloud Ramro",
    "description": "5 Websites, Unlimited nvme-SSD Storage, Daily Backups, Unlimited Free SSL, 50 Emails, SSH Access, Managed WordPress.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "NPR",
      "price": "210",
      "url": "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially&promocode=NONE"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.4",
      "reviewCount": "297"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Cloud Babaal",
    "description": "Unlimited Websites, Unlimited nvme-SSD Storage, Daily Backups, Free Domain, Multiple Data Centers, Managed WordPress.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "NPR",
      "price": "390",
      "url": "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially&promocode=NONE"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.4",
      "reviewCount": "297"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Cloud Mazzako",
    "description": "Unlimited Websites, Free Google Workspace, Free Domain, 4GB RAM, Multiple Data Centers, Managed WordPress.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "NPR",
      "price": "720",
      "url": "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-mazzako&billingcycle=triennially&promocode=NONE"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.4",
      "reviewCount": "297"
    }
  }
]`,
    };
  };

  const cloudFaqSchema = () => {
    return {
      __html: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do Cloud Hosting plans use fast SSD storage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! All Cloud Hosting plans come with NVMe SSD storage for lightning-fast website speed and improved performance."
      }
    },
    {
      "@type": "Question",
      "name": "Is support available 24/7 in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Our dedicated Nepal-based support team is available 24/7 to help you with setup, migration, or any technical issues."
      }
    },
    {
      "@type": "Question",
      "name": "Do I get free SSL and backups with my plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every plan includes free SSL certificates and regular backups to keep your website secure and safe."
      }
    }
  ]
}`,
    };
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={homepageSchema()}
        key="homepage-faq-jsonld"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={productSchema()}
        key="product-jsonld"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={cloudFaqSchema()}
        key="cloud-faq-jsonld"
      />
    </>
  );
};

export default SEOSchema;