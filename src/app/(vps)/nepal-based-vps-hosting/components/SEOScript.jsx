import React from "react";

const SEOScript = () => {
  const nepalVpsHostingSchema = () => {
    return {
      __html: `
      {
        "@context": "http://schema.org/",
        "@type": "Product","name": "VPS Hosting in Nepal",
        "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
        "description": "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
        "sku": "VPS Hosting",
        "brand": { "@type": "Brand", "name": "Nest Nepal" },
        "review": {
            "@type": "Review",
            "reviewRating": { "@type": "Rating", "ratingValue": "4.6", "bestRating": "5" },
            "author": { "@type": "Organization", "name": "Nest Nepal" }
        },
             
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "reviewCount": "7860" },
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NPR",
            "lowprice": "1399",
            "highprice": "11999",
"offercount": "4"
        }
    }
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={nepalVpsHostingSchema()}
      key="product-jsonld"
      defer
    />
  );
};

export default SEOScript;
