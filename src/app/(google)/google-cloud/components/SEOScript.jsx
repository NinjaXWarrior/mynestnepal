import React from "react";

const SEOScript = () => {
  const gSuiteSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Google Cloud Services in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Nest Nepal is an authorized Google Cloud partner in Nepal. Consult with our experts to choose the best Google Cloud plan tailored for your business needs.",
  "brand": {
    "@type": "Brand",
    "name": "Google Cloud"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://nestnepal.com/google-cloud/",
    "availability": "https://schema.org/InStock",
    "price": "0",
    "priceCurrency": "NPR",
    "priceValidUntil": "2026-12-31",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "price": "0",
      "priceCurrency": "NPR",
      "description": "Pricing depends on your business requirements. Contact Nest Nepal for a personalized consultation."
    }
  },
  "isRelatedTo": {
    "@type": "Product",
    "name": "Google Workspace in Nepal",
    "url": "https://nestnepal.com/google-workspace/"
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
