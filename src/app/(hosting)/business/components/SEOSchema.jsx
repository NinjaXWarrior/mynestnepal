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
              "text": "Business hosting is a specialized hosting service designed for businesses, offering advanced features, higher performance, and increased resources compared to standard hosting plans."
            }
          },
          {
            "@type": "Question",
            "name": "Why is business hosting important for my company's website?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Business hosting ensures higher reliability, faster loading times, and better security, which are crucial for maintaining a professional online presence."
            }
          },
          {
            "@type": "Question",
            "name": "What features should I look for in a business hosting plan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Look for features such as dedicated resources, robust security measures, scalability, excellent customer support, and performance optimization tools."
            }
          },
          {
            "@type": "Question",
            "name": "Can I upgrade from a shared hosting plan to a business hosting plan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal allow seamless upgrades from shared hosting to business hosting as your website grows."
            }
          },
          {
            "@type": "Question",
            "name": "How does business hosting contribute to website performance and speed?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Business hosting provides dedicated resources, faster servers, and optimized configurations, resulting in improved website performance and loading speeds."
            }
          }, 
          {
            "@type": "Question",
            "name": "Is business hosting suitable for e-commerce websites and online stores?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, business hosting is ideal for e-commerce sites, offering the performance and security required for handling online transactions"
            }
          },
          {
            "@type": "Question",
            "name": "What security measures are included in business hosting packages?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Business hosting typically includes advanced security features like SSL certificates, firewalls, malware scanning, and regular backups to protect your website."
            }
          },
          {
            "@type": "Question",
            "name": " Can I host multiple domains under a single business hosting account?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal’s business hosting plans support hosting multiple domains, allowing you to manage several websites from one account."
            }
          },
          {
            "@type": "Question",
            "name": "How does business hosting support scalability for growing businesses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Business hosting plans are designed to be scalable, allowing you to easily upgrade resources as your business expands and website traffic increases."
            }
          },
          {
            "@type": "Question",
            "name": "Are there any specific technical requirements for choosing a business hosting plan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While requirements may vary, businesses should consider factors like server performance, storage space, bandwidth, and the ability to run specific applications."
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
