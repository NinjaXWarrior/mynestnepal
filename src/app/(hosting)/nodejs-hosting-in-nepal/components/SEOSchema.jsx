const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is NodeJS?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "NodeJS is a popular server-side JavaScript runtime environment used to build scalable and fast applications."
    }
  },{
    "@type": "Question",
    "name": "What is NodeJS hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "NodeJS hosting is a type of web hosting that is optimized for running NodeJS applications. It typically provides the necessary infrastructure, tools, and support to run NodeJS applications."
    }
  },{
    "@type": "Question",
    "name": "What are the benefits of NodeJS hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "NodeJS hosting offers a range of benefits, including high-performance, scalability, and flexibility. It's ideal for running real-time applications, APIs, and microservices."
    }
  },{
    "@type": "Question",
    "name": "What kind of hosting plans are available for NodeJS?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "NodeJS hosting plans can vary, but generally, they include shared hosting, VPS hosting, and dedicated server hosting."
    }
  },{
    "@type": "Question",
    "name": "Do I need any special skills to host a NodeJS application?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It depends on the hosting provider and the hosting plan you choose. Some hosting providers offer managed NodeJS hosting plans that take care of everything for you, while others require some technical knowledge to set up and manage."
    }
  },{
    "@type": "Question",
    "name": "What kind of support can I expect with NodeJS hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "The level of support varies depending on the hosting provider and plan you choose. However, most hosting providers offer 24/7 support through various channels like phone, email, and live chat."
    }
  },{
    "@type": "Question",
    "name": "Can I install other software and packages with NodeJS hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, most NodeJS hosting providers allow you to install other software and packages as needed to support your application."
    }
  },{
    "@type": "Question",
    "name": "How do I choose the right NodeJS hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It's important to consider factors such as performance, uptime, security, support, and pricing when choosing a NodeJS hosting provider. Look for providers that specialize in NodeJS hosting and have a good reputation in the industry."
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
