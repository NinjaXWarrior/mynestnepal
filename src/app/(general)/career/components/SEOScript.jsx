import React from "react";

const SEOScript = () => {
  const careerSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product",
        "name": "Career",
        "description": "Discover career advancement at Nest Nepal with exciting job prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities..",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "brand": {
          "@type": "Brand",
          "name": "Nest Nepal"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.7",
          "reviewCount": "7860"
        }
      }
      
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={careerSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
