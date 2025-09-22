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
      "name": "What is eCommerce Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "eCommerce hosting is web hosting designed for online stores. It provides scalability, security, and speed to deliver a reliable shopping experience. Features include SSL certificates, secure payment processing, shopping cart functionality, inventory management, and fast loading times to handle transactions safely and keep customers satisfied."
      }
    },
    {
      "@type": "Question",
      "name": "What features does Nest Nepal offer for e-commerce hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s eCommerce hosting includes free SSL certificates, DDoS protection, NVMe SSD storage, and dedicated LVE RAM for secure cPanel hosting. Additional features are load balancers, unlimited bandwidth, white-labeled nameservers, and 100% uptime. All plans come with free website migration and priority support."
      }
    },
    {
      "@type": "Question",
      "name": "How much does eCommerce hosting cost at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers affordable eCommerce hosting plans starting at रू. 1,250 per month for the Basic Plan, which includes 2GB LVE RAM, SSD storage, and unmetered bandwidth. The Extreme Plan, priced at रू. 4,000 per month, offers higher performance and advanced features. All plans include free SSL, professional support, and website migration."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use my own domain name with eCommerce hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can connect your existing domain or purchase a new one through Nest Nepal. We make the DNS setup simple and provide guidance, ensuring your store looks professional and is easy to find online."
      }
    },
    {
      "@type": "Question",
      "name": "How can I keep my eCommerce website and customer data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s eCommerce hosting includes free SSL encryption, DDoS protection, and regular security updates. Additional best practices include enabling firewalls, using strong passwords, two-factor authentication, and keeping your platform and plugins updated. Automated backups are included for quick recovery if needed."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal offer migration support for e-commerce websites?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal provides free eCommerce website migration, including transferring files, databases, and settings with minimal downtime. Whether you’re moving from shared hosting, VPS, or another provider, our team ensures a smooth transition."
      }
    },
    {
      "@type": "Question",
      "name": "Is it possible to modify the nameservers for my e-commerce website at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can modify your nameservers anytime with Nest Nepal’s eCommerce hosting. This flexibility allows you to fully control and customize your domain setup for seamless integration."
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
