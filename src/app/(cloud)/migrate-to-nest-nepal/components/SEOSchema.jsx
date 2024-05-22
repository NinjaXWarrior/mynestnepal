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
            "name": "What is the free website migration service offered by Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers a free website migration service that helps you transfer your existing website from your current hosting provider to our servers. Our team of experts handles the entire migration process, without any downtime and data loss."
            }
          },
          {
            "@type": "Question",
            "name": "How can I request a free website migration with Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To request a free website migration, simply sign up for one of our hosting plans and contact our support team. Provide details of your current hosting provider, including login credentials and any specific requirements. Our team will coordinate with you to schedule the migration at a convenient time."
            }
          },
          {
            "@type": "Question",
            "name": "What types of websites can be migrated for free by Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We can migrate a variety of websites, including WordPress, Joomla, Drupal, Magento, and custom-built sites. Our team has experience with different platforms and ensures a smooth transition regardless of your website's complexity."
            }
          },
          {
            "@type": "Question",
            "name": "Are there any hidden fees associated with the free website migration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, there are no hidden fees for our free website migration service. As long as you sign up for one of our hosting plans, the migration is completely free of charge."
            }
          },
       {
            "@type": "Question",
            "name": "How long does the website migration process take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The duration of the website migration process depends on the size and complexity of your site. Most migrations are completed within 24-48 hours. We will provide you with an estimated timeline once we review your specific requirements."
            }
          },
       {
            "@type": "Question",
            "name": "Will my website data be safe during the migration process?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we prioritize the security and integrity of your website data during the migration process. Our experts follow strict protocols to ensure your data is transferred safely and securely, with no loss or corruption."
            }
          },
       {
            "@type": "Question",
            "name": "Can I migrate multiple websites for free with Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can migrate multiple websites for free with Nest Nepal, as long as each website is associated with an active hosting plan. Contact our support team to discuss the details and schedule the migrations accordingly."
            }
          },
       {
            "@type": "Question",
            "name": "What happens if I encounter issues after the migration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If you experience any issues after the migration, our support team is available 24/7 to assist you. We offer comprehensive post-migration support to address any problems and ensure your website is running smoothly on our servers."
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
