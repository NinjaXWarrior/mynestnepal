import React from "react";

const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is eCommerce hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "eCommerce hosting is a specialized web hosting service designed for online stores, ensuring secure, scalable, and high-performance operations. It includes essential features like SSL certificates, secure payment gateways, shopping cart functionality, and inventory management. Optimized for high traffic and transactions, eCommerce hosting keeps your store accessible, secure, and seamlessly integrated with popular platforms, enabling smooth online sales."
    }
  },{
    "@type": "Question",
    "name": "What features does Nest Nepal provide in an eCommerce hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal offers secure, scalable, and high-performance eCommerce hosting with cPanel for easy management. We provide free SSL, DDoS protection, load balancers, and whitelabelled nameservers for optimal security and reliability. Our plans include dedicated LVE RAM, NVMe SSD storage, unmetered bandwidth, and a 100% uptime guarantee to keep your store running smoothly. Plus, benefit from free website migration and priority support for a hassle-free experience."
    }
  },{
    "@type": "Question",
    "name": "How much does eCommerce hosting cost?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal offers affordable eCommerce hosting with plans tailored to your business needs. Pricing starts at रू. 1,250/month for the eCommerce Basic Plan, which includes a 2GB Dedicated LVE RAM, unmetered bandwidth, and NVMe SSD storage. For larger businesses, the eCommerce Extreme Plan is available at रू. 4,000/month, offering enhanced resources and features. Get cost-effective, high-performance hosting without compromising on quality and reliability."
    }
  },{
    "@type": "Question",
    "name": "Can I use my own domain name with eCommerce hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. With Nest Nepal’s eCommerce hosting, you can easily use your domain name. Whether you already have a domain or need to purchase one, our hosting plans allow seamless integration. We provide easy setup tools and step-by-step instructions to configure your domain, ensuring your online store is accessible and professionally branded."
    }
  },{
    "@type": "Question",
    "name": "How do I ensure the security of my eCommerce site and customer information?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Protecting your eCommerce site and customer data is essential to prevent cyber threats. Always use a trusted, regularly updated eCommerce platform with built-in security features. We also advise enabling SSL Encryption for sensitive data as well as using strong, complex passwords. You should also implement Two-Factor Authentication (2FA). Make sure to regularly update your eCommerce platform, plugins, and security patches. Use a Firewall to protect your site from unauthorized access and regularly backup your site and data to secure locations."
    }
  },{
    "@type": "Question",
    "name": "Can Nest Nepal assist with the migration of existing eCommerce websites to their hosting platform, including all data and configurations?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, at Nest Nepal, we provide comprehensive migration assistance to ensure a smooth transition to our eCommerce hosting platform. Our expert team will manage the entire migration process, including transferring your website's data, configurations, and settings. We work closely with you to minimize downtime and keep your site fully functional during the migration. Trust us to handle the technical aspects while you enjoy the benefits of our reliable and high-performance hosting."
    }
  },{
    "@type": "Question",
    "name": "Can I customize the nameservers for my eCommerce website at Nest Nepal?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Absolutely! When you host your eCommerce website with Nest Nepal, you have the freedom to customize the nameservers. This flexibility allows you to align your domain configuration according to your specific needs, ensuring seamless integration and control over your online store's web presence."
    }
  }]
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
