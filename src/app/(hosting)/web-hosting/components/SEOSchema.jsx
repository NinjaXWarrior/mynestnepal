const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is web hosting and why is it important?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Web hosting is a service that allows individuals and businesses to store website files on a server, making them accessible to users worldwide.

Web Hosting is important as it ensures your site is available online 24/7 and supports its growth and traffic increases. It even affects loading times, which contributes to the overall user experience. Web Hosting also provides the added layer of security against cyber threats and offers good reliability."
    }
  },{
    "@type": "Question",
    "name": "What factors should I consider when choosing a web hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "When selecting a web hosting provider, Nest Nepal recommends choosing providers that guarantee 99% uptime, speed, and reliability. We also advise users to look for security features such as SSL, firewalls, and malware protection. Providers who can offer user-friendly control panels like cPanel are highly recommended.

Aside from these, choose a provider that assists with future growth and offers 24/7 customer support. Don’t forget to compare costs, features, and hidden fees as well as look for backup and recovery options before choosing. Selecting the right web hosting provider like Nest Nepal, ensures a secure, fast, and scalable website experience."
    }
  },{
    "@type": "Question",
    "name": "Should I pick shared hosting for my website?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Shared hosting is a popular hosting option where a provider hosts multiple websites on one physical web server. And because you're sharing resources, say employees in an office building, you spend less but have fewer options and less control. 

If your website is new or small, shared hosting is a budget-friendly and easy-to-manage option. But if you expect growth or are thinking about scaling your site in the future, consider VPS or Cloud Hosting for scalability."
    }
  },{
    "@type": "Question",
    "name": "What does 99.9% Uptime mean?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Uptime is a term used to describe the amount of time that a web server is fully functional and online. When a server crashes or goes offline, all of the websites hosted on it are also rendered useless until the problem is repaired. Thus, server uptime is a direct indicator of the reliability and consistency of a web hosting provider. 

If a hosting provider boasts 99.9% uptime, you can rest assured that your websites will have little to no downtime."
    }
  },{
    "@type": "Question",
    "name": "What types of web hosting plans does Nest Nepal offer?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Nest Nepal offers various web hosting services, including shared hosting, Virtual Private Server (VPS) hosting, dedicated hosting, cloud web hosting, E-commerce Hosting, Managed WordPress Hosting, and reseller Hosting. Each hosting type differs regarding resources assigned, specialty, control, configuration, and scalability."
    }
  },{
    "@type": "Question",
    "name": "Can I change my web hosting plan if my website grows in the future?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, you can transition to a new web hosting plan when you are ready to scale your website or increase your storage capacity and processing power. It’s recommended to upgrade your hosting solution once your traffic increases as it makes your website faster and more resilient."
    }
  },{
    "@type": "Question",
    "name": "Is there any service available to migrate my existing website to Nest Nepal’s web hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, we offer free website migration for new customers. Moving your current website to Nest Nepal Web Hosting is a simple process. As part of the new account onboarding process, we recommend using our free Website Migration Tool. Just answer a few simple questions and we'll move your site."
    }
  },{
    "@type": "Question",
    "name": "Is my website secure on your hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, we provide SSL certificates, daily backups, firewalls, and DDoS protection for security."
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
