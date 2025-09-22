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
        "text": "Nest Nepal transfers your website from your current host to our servers for free, ensuring no downtime or data loss."
      }
    },
    {
      "@type": "Question",
      "name": "How can I request a free website migration with Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contact our support team after enrolling in a hosting plan. Provide your login credentials and hosting details, and we'll schedule the migration at a convenient time."
      }
    },
    {
      "@type": "Question",
      "name": "What types of websites can be migrated for free by Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We can migrate almost any website, including WordPress, Joomla, Drupal, Magento, and custom-built sites."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any hidden fees associated with the free website migration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The migration is completely free as long as you have an active hosting plan with us."
      }
    },
    {
      "@type": "Question",
      "name": "How long does the website migration process take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most migrations are completed within 24 to 48 hours, depending on the website's size and complexity."
      }
    },
    {
      "@type": "Question",
      "name": "Will my website data be safe during the migration process?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. We follow strict protocols to ensure your data is transferred safely and without corruption."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate multiple websites for free with Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, as long as each website has its own hosting plan. Our support team will coordinate the migration efficiently."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if I encounter issues after the migration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our support team is available 24/7 to resolve any post-migration issues and ensure your website runs smoothly."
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
