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
      "name": "What is VPS Hosting in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Virtual Private Server (VPS) hosting is a website hosting environment that dedicates resources such as RAM and CPU to your account. This is made possible by virtualizing a dedicated server and splitting its resources among multiple users, giving each their own private server space."
      }
    },
    {
      "@type": "Question",
      "name": "Is Nest Nepal reliable for VPS Hosting in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Nest Nepal is a trusted VPS hosting provider in Nepal. With blazing fast server speeds, excellent support, and high uptime reliability, Nest Nepal ensures your hosting environment remains stable and dependable without frustrating downtime."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between Shared vs VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shared hosting means multiple users share the same server resources with no guaranteed allocation of RAM or CPU, and no full root access. VPS hosting, on the other hand, provides dedicated resources and full root access, allowing you to run commands and make configuration changes for a more customized hosting environment."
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
