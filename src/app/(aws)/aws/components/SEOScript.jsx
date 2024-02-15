import React from "react";

const SEOScript = () => {
  const gSuiteSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "aws services",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Explore top-notch Managed AWS Services in Nepal with Nest Nepal. Elevate your online presence with reliable AWS Cloud Hosting solutions customized to meet your business needs.",
        "sku": "aws",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
                     
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "",
            "highprice": "",
"offercount": "5"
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
