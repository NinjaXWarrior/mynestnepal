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
      "name": "What is WordPress hosting and how is it different from regular hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WordPress hosting is optimized for WordPress sites with better speed, security, and ease of use compared to regular hosting. It comes pre-configured with features like auto-updates, backups, and caching."
      }
    },
    {
      "@type": "Question",
      "name": "Why should you choose Nest Nepal for WordPress Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers local support, SSD-powered servers, free SSL, backups, and plans customized for WordPress performance. Our infrastructure is trusted by Nepali businesses and bloggers."
      }
    },
    {
      "@type": "Question",
      "name": "Why do I need WordPress hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WordPress hosting ensures faster loading, easier management, and improved security for WordPress websites. It eliminates the need for manual setup and ensures platform compatibility."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of using WordPress hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Benefits include faster speed, better security, automated backups, and one-click installations. WordPress hosting is built to maximize the performance and reliability of WordPress sites."
      }
    },
    {
      "@type": "Question",
      "name": "Is WordPress hosting suitable for large websites with high traffic?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal’s scalable WordPress hosting is designed to handle high traffic through resource allocation, cloud infrastructure, and optimized server configurations."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use WordPress hosting for an eCommerce website?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Our WordPress hosting supports WooCommerce and is ideal for eCommerce, offering performance, security, and uptime for online stores in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "How much does WordPress Hosting cost in Nepal at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers affordable and scalable WordPress hosting plans starting from entry-level packages to high-performance options for large businesses."
      }
    },
    {
      "@type": "Question",
      "name": "Can I buy a domain and WordPress hosting together from Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can register a domain and buy WordPress hosting in Nepal as a bundled package from Nest Nepal for convenience and cost savings."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide cPanel and email with your WordPress hosting plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All WordPress hosting plans come with cPanel access, custom email creation, and domain management tools."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing WordPress website to Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We offer free WordPress website migration with no downtime or data loss, making it easy to switch to Nest Nepal hosting."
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
