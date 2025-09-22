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
      "name": "What is Nepal Based VPS Hosting? Is the VPS physically present in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nepal Based VPS Hosting is one of our most popular VPS Hosting plans where your Virtual Private Server is provided directly from our own Nepal-based datacenters and architecture. Yes, the VPS is physically present in Kathmandu, Nepal. This ensures the highest speed possible and minimal latency for your online applications."
      }
    },
    {
      "@type": "Question",
      "name": "Do I get the Root Access for the VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide full root access for Nepal Based VPS Hosting. You’re free to provision and configure the web applications of your choice without any permission limitations."
      }
    },
    {
      "@type": "Question",
      "name": "How much is the average latency if pinged?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The average latency is around 5–10ms, even during peak hours."
      }
    },
    {
      "@type": "Question",
      "name": "Can you provide an example of a site hosted on Nepal Based VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, our main website “nestnepal.com” and our client portal “myaccount.nestnepal.com” are both hosted on Nepal Based VPS. We do this to ensure transparency among our clients."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide a Control Panel along with the VPS?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide a control panel with the VPS and also offer the facility to install it as needed."
      }
    },
    {
      "@type": "Question",
      "name": "Can I put cPanel on it and resell it to other clients?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can install cPanel and resell it to your own clients. At Nest Nepal, we are transparent and place no restrictions on VPS usage or consumption."
      }
    },
    {
      "@type": "Question",
      "name": "Can I add additional storage to the Nepal Based VPS Hosting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, for a very minimal cost, you can add additional storage based on your requirements."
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
