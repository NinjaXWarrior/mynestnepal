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
      "name": "What is NodeJS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NodeJS is a popular runtime environment that allows developers to run JavaScript on servers instead of just in browsers. It’s designed for handling many users at once without slowing down, making it ideal for scalable apps, real-time features, and backend services."
      }
    },
    {
      "@type": "Question",
      "name": "What is NodeJS hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NodeJS hosting is web hosting optimized for NodeJS applications. It includes pre-configured server infrastructure, tools, and support to ensure NodeJS apps run smoothly and securely."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of NodeJS hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NodeJS hosting provides high performance, scalability, and flexible deployment options. It’s especially effective for real-time applications, constant data exchange, API development, and microservice architectures used in enterprise environments."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of hosting plans are available for NodeJS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NodeJS hosting plans typically include shared hosting for beginners, VPS hosting for greater control, and dedicated servers for large-scale applications needing maximum performance and resources."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need any special skills to host a NodeJS application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Skill requirements depend on the hosting type. Managed NodeJS hosting handles server configuration, updates, and optimization with minimal user input. Self-managed hosting requires technical knowledge for environment setup and ongoing maintenance. Documentation and enterprise support help reduce complexity."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of support can I expect with NodeJS hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Support levels vary by hosting provider and plan. Most offer 24/7 support via phone, email, or chat. Premium tiers may include priority response times or dedicated account managers for advanced assistance."
      }
    },
    {
      "@type": "Question",
      "name": "Can I install other software and packages with NodeJS hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Most NodeJS hosting platforms allow installation of additional software packages and libraries. They often provide root access or package management tools, enabling developers to customize environments as needed."
      }
    },
    {
      "@type": "Question",
      "name": "How do I choose the right NodeJS hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When choosing a NodeJS hosting provider, consider performance, uptime reliability, security protocols, support quality, and pricing. Look for hosts specializing in NodeJS environments, with strong reputations and positive user reviews to ensure reliable service."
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
