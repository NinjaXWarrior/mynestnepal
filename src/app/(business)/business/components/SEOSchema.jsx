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
      "name": "What is business hosting, and how is it different from other hosting plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business hosting provides companies with more advanced resources, faster performance, and greater storage compared to standard hosting plans. It is optimized for heavier workloads and ensures reliable website operation."
      }
    },
    {
      "@type": "Question",
      "name": "Why is business hosting important for my company's website?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business hosting ensures faster loading speeds, enhanced security, and reliable performance. This helps prevent visitors from leaving, protects sensitive data, and makes your company appear more professional online."
      }
    },
    {
      "@type": "Question",
      "name": "What features should I look for in a business hosting plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Key features include dedicated server resources, SSL certificates, regular malware scans, scalability, 24/7 support, and performance optimization tools like caching plugins and CDN setups."
      }
    },
    {
      "@type": "Question",
      "name": "Can I upgrade from a shared hosting plan to a business hosting plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal allows seamless upgrades from shared hosting to business hosting as your website grows."
      }
    },
    {
      "@type": "Question",
      "name": "How does business hosting contribute to website performance and speed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business hosting improves speed through dedicated server resources, faster hardware, and optimized configurations that ensure faster page loading and better user experience."
      }
    },
    {
      "@type": "Question",
      "name": "Is business hosting suitable for e-commerce websites and online stores?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, business hosting is ideal for online stores, providing both high performance and security for transactions and customer data."
      }
    },
    {
      "@type": "Question",
      "name": "What security measures are included in business hosting packages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business hosting includes SSL certificates, firewalls, malware scanning, and regular automated backups to protect your website and data."
      }
    },
    {
      "@type": "Question",
      "name": "Can I host multiple domains under a single business hosting account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal's business hosting plans allow multiple domains under a single account, simplifying website management."
      }
    },
    {
      "@type": "Question",
      "name": "How does business hosting support scalability for growing businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business hosting plans allow you to easily upgrade server resources like CPU, RAM, and storage when traffic increases, enabling seamless scalability without downtime."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any specific technical requirements for choosing a business hosting plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Key requirements include server speed, storage capacity, bandwidth, and compatibility with the applications your business uses. These factors ensure smooth daily operations and handle growing traffic."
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
