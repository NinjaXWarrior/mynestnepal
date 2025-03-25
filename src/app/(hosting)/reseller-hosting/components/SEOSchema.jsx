const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
  {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is Reseller Hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Reseller hosting allows businesses to start their own web hosting company by purchasing server resources from a provider and selling them to clients under their own brand. It enables you to create and manage multiple hosting accounts, customize plans, and set your own pricing. With no need for server maintenance or technical expertise, it is ideal for web designers, developers, and entrepreneurs looking to expand their services and generate recurring revenue."
    }
  },{
    "@type": "Question",
    "name": "Can I brand the hosting services under my own name?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, with Nest Nepal’s reseller hosting, you can fully and seamlessly brand the services under your name. Our white-labeled hosting lets you customize the control panel, use your logo and domain, and create personalized hosting packages.  Branding the hosting services under your own name allows you to establish your own hosting business, build brand recognition, and provide a personalized experience to your clients."
    }
  },{
    "@type": "Question",
    "name": "What level of website performance can my clients expect with reseller hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Our reseller hosting is optimized for exceptional speed and performance with advanced caching and a powerful infrastructure. Your clients' websites will load very quickly, ensuring smooth user experiences even during high-traffic periods. Faster websites improve engagement and help retain visitors, helping your hosting services stand out."
    }
  },{
    "@type": "Question",
    "name": "How can I solve if my site shows HTTP?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "If your site displays HTTP instead of HTTPS, it means your connection isn’t secure. To fix this, enable SSL/TLS encryption by installing an SSL certificate from a trusted provider, like Nest Nepal. This ensures encrypted data transmission, protecting user information and enhancing security. Additionally, configure your server or CMS to redirect HTTP to HTTPS for a seamless secure experience and better SEO rankings."
    }
  },{
    "@type": "Question",
    "name": "If you initially selected an annual billing cycle but now wish to switch to a different billing cycle, what steps should you take?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "If you initially selected an annual billing cycle but now wish to switch to a different billing cycle, the best course of action is to contact our customer support and create a ticket. Reach out to us via our designated support channels on website, email, live chat, or phone. Explain your situation and request the change of billing cycle. We will guide you through the necessary steps and assist you in making the switch."
    }
  },{
    "@type": "Question",
    "name": "Are there any hidden charges for Nest Nepal Customers?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Since, we are a VAT registered company, We only charge 13% VAT as an extra amount. Beside these, There are no Hidden or Extra Costs. That’s why we’re called as Best Web Hosting Company in Nepal."
    }
  },{
    "@type": "Question",
    "name": "What type of Control Panel do you offer ?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "We provide the best highly advanced with unlimited features integrated cPanel control panel included in every plans for free."
    }
  },{
    "@type": "Question",
    "name": "What is Entry Process (EP)?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Entry Process (EP) is the maximum number of simultaneous connections a hosting account can handle at any moment. Every time a visitor loads your website, runs a script, or accesses files, it consumes an entry process. If the EP limit is exceeded, new visitors may experience delays or temporary access denial until ongoing processes are completed. Choosing a hosting plan with a suitable EP allocation ensures smooth performance based on your website's traffic and resource needs."
    }
  },{
    "@type": "Question",
    "name": "Do you provide daily backups for Reseller Hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, we offer daily automatic backups for your website files, databases, and emails to ensure data security. You can easily restore your website in case of data loss or emergencies with our reliable backup system. We also consider your data safety to be our priority and ensure to give you peace of mind with every backup."
    }
  },{
    "@type": "Question",
    "name": "Can I migrate my existing Tomcat application to a new hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, you can migrate your existing Tomcat application to a new hosting provider. Most hosting providers offer migration services or provide guidance on how to do it yourself."
    }
  },{
    "@type": "Question",
    "name": "How do I ensure the security of my Tomcat application?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You can ensure the security of your Tomcat application by choosing a hosting provider with robust security features, regularly updating your software and packages, and following best practices for securing your application."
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
