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
      "name": "What is WordPress hosting, and how is it different from regular hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WordPress hosting is optimized to run WordPress sites efficiently. Unlike regular hosting, it comes with pre-configured WordPress environments, faster performance, and more robust security with automatic updates. This makes it ideal for bloggers, businesses, and developers using WordPress."
      }
    },
    {
      "@type": "Question",
      "name": "Why should you choose Nest Nepal for WordPress Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers blazing-fast SSD servers, free SSL, local support, one-click WordPress installation, automatic backups, and flexible hosting plans. Trusted by bloggers and businesses across Nepal, we provide reliable WordPress hosting tailored for growth."
      }
    },
    {
      "@type": "Question",
      "name": "Why do I need WordPress hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WordPress hosting provides improved speed, stability, and ease of use. It eliminates manual setup, ensures faster loading times, and adds enhanced security measures specific to WordPress websites."
      }
    },
    {
      "@type": "Question",
      "name": "What are the advantages of WordPress hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "WordPress hosting delivers faster page speeds, stronger security, and easier management of WordPress websites. With Nest Nepal, you also benefit from local support and scalable resources for growth."
      }
    },
    {
      "@type": "Question",
      "name": "Is WordPress hosting good for huge websites with high traffic?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. WordPress hosting, especially when powered by cloud or VPS, is excellent for large or high-traffic websites. Nest Nepal offers scalable plans that handle traffic spikes without downtime."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use WordPress hosting for an e-commerce website?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal’s WordPress hosting supports WooCommerce and other eCommerce plugins, providing high performance, SSL security, and reliable uptime for online stores in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "What is the price of WordPress Hosting in Nepal at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers budget-friendly WordPress hosting plans designed for everyone from bloggers to businesses. Plans start at an affordable rate with flexible upgrades based on traffic and resource needs."
      }
    },
    {
      "@type": "Question",
      "name": "Can I buy a domain name with WordPress hosting at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal offers bundled plans that include both domain registration and WordPress hosting, saving you time and making setup easier."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer cPanel and email with your WordPress hosting plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All WordPress hosting plans from Nest Nepal come with cPanel access and webmail features, allowing you to create professional email accounts under your domain."
      }
    },
    {
      "@type": "Question",
      "name": "Can I move my existing WordPress website to Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal provides free WordPress website migration, including transferring files, databases, and settings with zero downtime."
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
