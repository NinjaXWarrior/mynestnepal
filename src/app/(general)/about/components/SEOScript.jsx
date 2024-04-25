import React from "react";

const SEOScript = () => {
  const gSuiteSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org",
        "@type": "About Page",
        "name": "About Us",
        "description": "Unveil the journey of Nest Nepal, your trusted host. Elevate Your Online Presence with the Best Web Hosting in Nepal",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.7",
          "bestRating": "5",
          "worstRating": "4",
          "reviewCount": "100", 
          "itemReviewed": {
            "@type": "Organization",
            "name": "Nest Nepal"
          }
        }
      }      
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={gSuiteSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
