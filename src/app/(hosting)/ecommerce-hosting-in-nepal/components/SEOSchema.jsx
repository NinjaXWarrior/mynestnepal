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
        "text": "eCommerce hosting is a specialized web hosting solution built for online stores. It offers the performance, security, and scalability required to run a reliable shopping experience. Features typically include SSL certificates, secure payment gateways, shopping cart support, inventory management, and fast-loading speeds, everything needed to ensure safe and smooth transactions for your customers."
      }
    },
    {
      "@type": "Question",
      "name": "What features does Nest Nepal offer for e-commerce hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal’s eCommerce hosting provides everything you need to run a successful online store in Nepal. Enjoy secure cPanel hosting with NVMe SSD storage, free SSL certificates, DDoS protection, and dedicated LVE RAM. We also offer whitelabelled nameservers, unmetered bandwidth, load balancers, and a 100% uptime guarantee. Every plan includes free website migration and priority support to help your business run without interruption."
      }
    },
    {
      "@type": "Question",
      "name": "How much does eCommerce hosting cost at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At Nest Nepal, our e-commerce hosting plans are designed to be affordable and scalable based on your business needs. Pricing starts at रू. 1,250 per month for the Basic Plan, which includes essential resources like 2GB LVE RAM, SSD storage, and unmetered bandwidth. For larger or more demanding websites, the Extreme Plan is available at रू. 4,000 per month, offering greater performance and advanced features. All plans come with free SSL, expert support, and website migration, ensuring great value for businesses of all sizes in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use my own domain name with eCommerce hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can easily connect an existing domain or purchase a new one directly from Nest Nepal. Our eCommerce hosting fully supports custom domain names and includes step-by-step guidance for DNS setup—ensuring your store appears professional and is easily accessible online."
      }
    },
    {
      "@type": "Question",
      "name": "How can I keep my eCommerce website and customer data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Security is a top priority at Nest Nepal. Our eCommerce hosting includes free SSL encryption, DDoS protection, and regular security patches. For additional safety, we recommend using complex passwords, enabling two-factor authentication (2FA), installing firewalls, and keeping your platform and plugins up to date. We also offer automated backups to help you recover data in case of emergencies."
      }
    },
    {
      "@type": "Question",
      "name": "Does Nest Nepal offer migration support for e-commerce websites?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide free eCommerce website migration. Our technical team handles the full transfer, including files, databases, settings, and configurations, with minimal or zero downtime. Whether you're moving from shared hosting, VPS, or another provider, we’ll ensure your store is live and operational on our platform without any hassle."
      }
    },
    {
      "@type": "Question",
      "name": "Can I customize the nameservers for my e-commerce website at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When you host your eCommerce website with Nest Nepal, you have the freedom to customize the nameservers. This flexibility allows you to align your domain configuration according to your specific needs, ensuring seamless integration and control over your online store's web presence."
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
