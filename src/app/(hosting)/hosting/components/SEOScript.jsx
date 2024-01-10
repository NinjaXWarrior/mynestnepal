import React from "react";

const SEOScript = () => {
  const hostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "hosting",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Elevate your online presence with Nest Nepal's premium web hosting services. Experience blazing-fast speeds, unwavering reliability, and top-notch security for your website.",
        "sku": "hosting",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
        "review": {
            "@type": "Review",
            "reviewRating": { "@type": "Rating", "ratingValue": "4.7", "bestRating": "5" },
            "author": { "@type": "Organization", "name": "Nest Nepal" }
        },
             
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" }
        
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={hostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
