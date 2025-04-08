const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is Tomcat hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Tomcat hosting is a type of web hosting that is optimized for running Java Servlet and JSP applications using the Apache Tomcat server."
    }
  },{
    "@type": "Question",
    "name": "What are the benefits of Tomcat hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Tomcat hosting offers a range of benefits, including support for Java applications, scalability, flexibility, robust security features, and reliable performance."
    }
  },{
    "@type": "Question",
    "name": "What kind of hosting plans are available for Tomcat?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Tomcat hosting plans can vary, but generally, they include shared hosting, VPS hosting, and dedicated server hosting."
    }
  },{
    "@type": "Question",
    "name": "Do I need any special skills to host a Tomcat application?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It depends on the hosting provider and the hosting plan you choose. Some hosting providers offer managed Tomcat hosting plans that take care of everything for you, while others require some technical knowledge to set up and manage."
    }
  },{
    "@type": "Question",
    "name": "What kind of support can I expect with Tomcat hosting?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "The level of support varies depending on the hosting provider and plan you choose. However, most hosting providers offer 24/7 support through various channels like phone, email, and live chat."
    }
  },{
    "@type": "Question",
    "name": "Can I migrate my existing Tomcat application to a new hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, most Tomcat hosting providers allow you to install other software and packages as needed to support your application."
    }
  },{
    "@type": "Question",
    "name": "How do I choose the right Tomcat hosting provider?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "It's important to consider factors such as performance, uptime, security, support, and pricing when choosing a Tomcat hosting provider. Look for providers that specialize in Tomcat hosting and have a good reputation in the industry."
    }
  },{
    "@type": "Question",
    "name": "Is Tomcat hosting suitable for small businesses?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, Tomcat hosting is suitable for businesses of all sizes, from small startups to large enterprises."
    }
  },{
    "@type": "Question",
    "name": "Can I upgrade my Tomcat hosting plan as my needs grow?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, most Tomcat hosting providers offer scalable hosting plans that allow you to easily upgrade or downgrade your plan as your hosting needs change."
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
