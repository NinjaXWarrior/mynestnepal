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
      "name": "What is Tomcat hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tomcat hosting is web hosting specifically configured to run Java Servlet and JSP applications using the Apache Tomcat server. It provides a Java-friendly environment with built-in tools for deploying and managing applications."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of Tomcat hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tomcat hosting delivers reliable Java application support with scalable infrastructure, customization options, and robust security. It ensures consistent performance through optimized resource allocation and stability controls."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of hosting plans are available for Tomcat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tomcat hosting is available in three main types: Shared hosting for beginners or small projects, VPS hosting for more control and resources, and dedicated server hosting for large-scale, high-performance applications."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need any special skills to host a Tomcat application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the hosting type. Managed Tomcat hosting providers handle most technical tasks, while unmanaged plans may require knowledge of server configuration and application deployment."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of support can I expect with Tomcat hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most providers offer 24/7 support via phone, email, or live chat. The quality varies, with some offering access to Java and Tomcat experts, while others provide only general support."
      }
    },
    {
      "@type": "Question",
      "name": "Can I install other software and packages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Most Tomcat hosting providers allow installation of additional software and packages needed for your application, giving developers flexibility to customize their environment."
      }
    },
    {
      "@type": "Question",
      "name": "How do I choose the right Tomcat hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When choosing a Tomcat host, consider performance, uptime reliability, security measures, support quality, and pricing. Look for providers with proven expertise in Tomcat hosting rather than generic web hosting."
      }
    },
    {
      "@type": "Question",
      "name": "Is Tomcat hosting suitable for small businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Tomcat hosting is cost-effective for small businesses and startups, while still offering the scalability and performance required by larger enterprises running complex Java applications."
      }
    },
    {
      "@type": "Question",
      "name": "Can I upgrade my Tomcat hosting plan as my needs grow?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most providers allow you to scale your Tomcat hosting plan up or down as needed. Confirm upgrade options before signing up to ensure flexibility as your application grows."
      }
    },
    {
      "@type": "Question",
      "name": "Can I migrate my existing Tomcat application to a new hosting provider?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can migrate Tomcat applications to a new hosting provider. Many hosts offer migration assistance or step-by-step guidance for a smooth transition."
      }
    },
    {
      "@type": "Question",
      "name": "How do I ensure the security of my Tomcat application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To secure a Tomcat application, choose a hosting provider with strong security protocols, keep all software up to date, and follow established application security practices to protect against vulnerabilities."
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
